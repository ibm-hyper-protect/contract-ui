import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Button,
  Checkbox,
  Form,
  InlineLoading,
  InlineNotification,
  Link,
  Modal,
  PasswordInput,
  Tag,
  TextInput,
  Theme,
} from '@carbon/react';
import { ArrowRight, Asleep, CheckmarkFilled, ErrorFilled, Launch, Light, Renew } from '@carbon/icons-react';
import { version } from '../../package.json';
import hyperProtectLogo from '../assets/CloudHyperProtect.svg';
import DesktopTitleBar from '../components/DesktopTitleBar';
import apiClient from '../services/apiClient';
import authService from '../services/authService';
import { useAuthStore } from '../store/authStore';
import { useConfigStore } from '../store/configStore';
import { useThemeStore } from '../store/themeStore';
import { getPrimaryRole } from '../utils/roles';
import { validateEmail } from '../utils/validators';

const defaultServerUrl = 'http://localhost:8080';
const repositoryUrl = 'https://github.com/ibm-hyper-protect/contract-ui';
const normalizeServerUrl = (value) => value.trim().replace(/\/+$/, '');

function serverUrlError(value) {
  if (!value) return 'Enter a server URL.';
  try {
    const { protocol } = new URL(value);
    return ['http:', 'https:'].includes(protocol) ? '' : 'Use an HTTP or HTTPS URL.';
  } catch {
    return 'Enter a valid server URL, such as http://localhost:8080.';
  }
}

function extractServerVersion(payload) {
  const values = [payload?.version, payload?.backend?.version, payload?.app?.version];
  return values.find((value) => typeof value === 'string' && value.trim())?.trim() || null;
}

async function fetchServerInfo(url) {
  return fetch(url, {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal: AbortSignal.timeout(5000),
  });
}

async function checkServer(url, log = () => {}) {
  const startedAt = Date.now();
  log('GET ' + url + '/health');
  try {
    const response = await fetchServerInfo(url + '/health');
    log('HTTP ' + response.status + ' in ' + (Date.now() - startedAt) + ' ms');
    if (!response.ok) {
      return { status: 'offline', message: 'The server returned HTTP ' + response.status + '. Check the server URL and try again.' };
    }

    let serverVersion = extractServerVersion(await response.json().catch(() => null));
    if (!serverVersion) {
      log('Looking up the server version at /about');
      try {
        const about = await fetchServerInfo(url + '/about');
        if (about.ok) serverVersion = extractServerVersion(await about.json().catch(() => null));
        else log('/about returned HTTP ' + about.status);
      } catch {
        log('The server version could not be retrieved.');
      }
    }
    return { status: 'online', version: serverVersion };
  } catch (error) {
    log(error.name === 'TimeoutError' ? 'The connection timed out.' : 'The connection failed.');
    return { status: 'offline', message: 'Check the server URL and your connection, then try again.' };
  }
}

const serverLabels = {
  checking: { text: 'Checking', type: 'gray' },
  online: { text: 'Online', type: 'green', icon: CheckmarkFilled },
  offline: { text: 'Offline', type: 'red', icon: ErrorFilled },
};

const Login = ({ onLogin, oidcError }) => {
  const [username, setUsername] = useState(() => localStorage.getItem('remembered_email') || '');
  const [rememberEmail, setRememberEmail] = useState(() => Boolean(localStorage.getItem('remembered_email')));
  const [password, setPassword] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [oidcStatus, setOidcStatus] = useState('idle');
  const [error, setError] = useState('');

  const [showServerConfig, setShowServerConfig] = useState(false);
  const [tempServerUrl, setTempServerUrl] = useState(defaultServerUrl);
  const [activeResult, setActiveResult] = useState(null);
  const [testResult, setTestResult] = useState(null);
  const [connectionLogs, setConnectionLogs] = useState([]);
  const activeRequest = useRef(0);
  const testRequest = useRef(0);

  const setAuth = useAuthStore((state) => state.setAuth);
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const serverUrl = useConfigStore((state) => state.serverUrl) || defaultServerUrl;
  const setServerUrl = useConfigStore((state) => state.setServerUrl);
  const setConnectionStatus = useConfigStore((state) => state.setConnectionStatus);

  useEffect(() => {
    if (oidcError) {
      setError(oidcError.message);
      setOidcStatus('idle');
    }
  }, [oidcError]);

  const checkActiveServer = useCallback(async () => {
    const request = ++activeRequest.current;
    setActiveResult({ url: serverUrl, status: 'checking' });
    const validationError = serverUrlError(serverUrl);
    const result = validationError ? { status: 'offline' } : await checkServer(serverUrl);
    if (activeRequest.current !== request) return;
    setActiveResult({ url: serverUrl, ...result });
    setConnectionStatus(result.status === 'online' ? 'connected' : 'failed');
  }, [serverUrl, setConnectionStatus]);

  useEffect(() => {
    apiClient.setBaseURL(serverUrl);
    checkActiveServer();
    return () => { activeRequest.current++; };
  }, [serverUrl, checkActiveServer]);

  const normalizedDraft = normalizeServerUrl(tempServerUrl);
  const currentServer = activeResult?.url === serverUrl ? activeResult : { status: 'checking' };
  const serverBadge = serverLabels[currentServer.status];
  const isTestingServer = testResult?.status === 'checking';
  const canSaveServer = testResult?.status === 'online' && testResult.url === normalizedDraft;
  const emailValidation = validateEmail(username.trim());
  const isOpeningBrowser = oidcStatus === 'opening';
  const isSigningIn = isLoggingIn || isOpeningBrowser;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setEmailTouched(true);
    setPasswordTouched(true);
    if (!emailValidation.valid || !password || isSigningIn) return;

    setError('');
    setIsLoggingIn(true);
    try {
      const email = username.trim();
      const response = await authService.login(email, password);
      setAuth(response.user, response.token);

      const roles = response.user.roles || [];
      localStorage.setItem('auth_token', response.token);
      localStorage.setItem('user_role', getPrimaryRole(roles));
      localStorage.setItem('user_roles', JSON.stringify(roles));
      localStorage.setItem('user_email', response.user.email);
      if (rememberEmail) localStorage.setItem('remembered_email', email);
      else localStorage.removeItem('remembered_email');

      onLogin(true);
    } catch (problem) {
      setError(problem.message || 'Check your email and password, then try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleOidcLogin = async () => {
    if (isSigningIn) return;
    setError('');
    setOidcStatus('opening');
    try {
      if (!window.electron?.auth?.startOidcServer || !window.electron?.shell?.openExternal) {
        throw new Error('IBM w3id sign-in is available in the desktop app.');
      }
      const { state } = await window.electron.auth.startOidcServer();
      const url = await authService.getOidcLoginUrl(state);
      await window.electron.shell.openExternal(url);
      setOidcStatus((status) => status === 'opening' ? 'waiting' : status);
    } catch (problem) {
      setError(problem.message || 'IBM w3id sign-in failed. Try opening the browser again.');
      setOidcStatus('idle');
    }
  };

  const resetServerTest = () => {
    testRequest.current++;
    setTestResult(null);
    setConnectionLogs([]);
  };

  const openServerConfig = () => {
    resetServerTest();
    setTempServerUrl(serverUrl);
    setShowServerConfig(true);
  };

  const closeServerConfig = () => {
    resetServerTest();
    setShowServerConfig(false);
  };

  const handleTestServer = async () => {
    const request = ++testRequest.current;
    const url = normalizedDraft;
    const validationError = serverUrlError(url);
    setConnectionLogs([]);
    if (validationError) {
      setTestResult({ url, status: 'invalid', message: validationError });
      return;
    }

    setTestResult({ url, status: 'checking' });
    const result = await checkServer(url, (line) => {
      if (request === testRequest.current) setConnectionLogs((previous) => [...previous, line]);
    });
    if (request === testRequest.current) setTestResult({ url, ...result });
  };

  const handleSaveServer = () => {
    if (!canSaveServer) return;
    if (normalizedDraft === serverUrl) checkActiveServer();
    else {
      apiClient.setBaseURL(normalizedDraft);
      setServerUrl(normalizedDraft);
    }
    closeServerConfig();
  };

  const openResource = (event) => {
    if (window.electron?.shell?.openExternal) {
      event.preventDefault();
      window.electron.shell.openExternal(event.currentTarget.href).catch(() => {
        setError('Could not open the link in your browser.');
      });
    }
  };

  return (
    <Theme theme={theme} className="login-theme">
      <DesktopTitleBar zIndex={9999} />
      <div className="login-page">
        <main className="login-sign-in" aria-labelledby="login-title">
          <div className="login-sign-in__content">
            <header className="login-sign-in__header">
              <img src={hyperProtectLogo} alt="" width={48} height={48} />
              <div>
                <h1 id="login-title">Sign in</h1>
                <p>IBM Confidential Computing</p>
              </div>
            </header>

            <Form className="login-form" onSubmit={handleSubmit} noValidate aria-busy={isSigningIn}>
              {error && (
                <InlineNotification
                  kind="error"
                  title="Sign-in failed"
                  subtitle={error}
                  onCloseButtonClick={() => setError('')}
                />
              )}
              <TextInput
                id="login-username"
                labelText="Email"
                placeholder="name@example.com"
                type="email"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                onBlur={() => setEmailTouched(true)}
                invalid={emailTouched && !emailValidation.valid}
                invalidText={emailValidation.error}
                disabled={isSigningIn}
                required
                autoComplete="username"
              />
              <PasswordInput
                id="login-password"
                labelText="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onBlur={() => setPasswordTouched(true)}
                invalid={passwordTouched && !password}
                invalidText="Enter your password."
                disabled={isSigningIn}
                required
                autoComplete="current-password"
              />
              <Checkbox
                id="remember-email"
                labelText="Remember email"
                checked={rememberEmail}
                onChange={(event) => setRememberEmail(event.target.checked)}
                disabled={isSigningIn}
              />
              <div className="login-form__actions">
                <Button
                  type="submit"
                  size="md"
                  renderIcon={isLoggingIn ? undefined : ArrowRight}
                  disabled={isSigningIn}
                >
                  {isLoggingIn ? 'Signing in…' : 'Sign in'}
                </Button>
                <Button
                  kind="tertiary"
                  size="md"
                  type="button"
                  renderIcon={Launch}
                  onClick={handleOidcLogin}
                  disabled={isSigningIn}
                >
                  {isOpeningBrowser ? 'Opening browser…' : oidcStatus === 'waiting' ? 'Open IBM w3id again' : 'Sign in with IBM w3id'}
                </Button>
              </div>
              {oidcStatus === 'waiting' && (
                <p className="login-form__status" role="status">Complete sign-in in your browser, then return to the app.</p>
              )}
              <p className="login-form__help">For sign-in help, contact your administrator.</p>
            </Form>

            <section className="login-server" aria-labelledby="login-active-server">
              <div className="login-server__details">
                <div className="login-server__heading">
                  <h2 id="login-active-server">Server</h2>
                  <div role="status">
                    <Tag size="sm" type={serverBadge.type} renderIcon={serverBadge.icon}>{serverBadge.text}</Tag>
                  </div>
                </div>
                <p className="login-server__address">{serverUrl}</p>
                {currentServer.version && <p className="login-server__version">Backend v{currentServer.version}</p>}
              </div>
              <div className="login-server__actions">
                <Button kind="ghost" size="sm" onClick={openServerConfig}>
                  Change server
                </Button>
                <Button
                  kind="ghost"
                  size="sm"
                  hasIconOnly
                  iconDescription="Check server connection"
                  renderIcon={Renew}
                  disabled={currentServer.status === 'checking'}
                  onClick={checkActiveServer}
                />
              </div>
            </section>
          </div>
        </main>

        <footer className="login-footer">
          <div className="login-links">
            <Link href={repositoryUrl + '/blob/main/README.md'} target="_blank" rel="noreferrer" onClick={openResource}>
              Documentation
            </Link>
            <Link href={repositoryUrl + '/issues'} target="_blank" rel="noreferrer" onClick={openResource}>
              Report an issue
            </Link>
          </div>
          <div className="login-footer__settings">
            <span>v{version}</span>
            <Button
              kind="ghost"
              size="sm"
              renderIcon={theme === 'white' ? Asleep : Light}
              onClick={toggleTheme}
            >
              {theme === 'white' ? 'Dark mode' : 'Light mode'}
            </Button>
          </div>
        </footer>

        <Modal
          open={showServerConfig}
          modalHeading="Change server"
          primaryButtonText="Save server"
          secondaryButtonText="Cancel"
          onRequestSubmit={handleSaveServer}
          onRequestClose={closeServerConfig}
          onSecondarySubmit={closeServerConfig}
          primaryButtonDisabled={!canSaveServer}
          selectorPrimaryFocus="#server-url"
          size="sm"
        >
          <div className="login-server-modal">
            <TextInput
              id="server-url"
              labelText="Server URL"
              placeholder={defaultServerUrl}
              value={tempServerUrl}
              invalid={testResult?.status === 'invalid'}
              invalidText={testResult?.message}
              onChange={(event) => {
                setTempServerUrl(event.target.value);
                resetServerTest();
              }}
              helperText="Test the connection to this address before saving."
            />
            <div className="login-server-modal__actions">
              <Button kind="tertiary" size="sm" onClick={handleTestServer} disabled={isTestingServer || !normalizedDraft}>
                Test connection
              </Button>
              {isTestingServer && <InlineLoading description="Testing connection…" />}
              {canSaveServer && <Tag type="green" size="sm" renderIcon={CheckmarkFilled}>Connection verified</Tag>}
            </div>
            {testResult?.status === 'offline' && (
              <InlineNotification kind="error" title="Connection failed" subtitle={testResult.message} hideCloseButton />
            )}
            {connectionLogs.length > 0 && (
              <details className="login-server-modal__details">
                <summary>Connection details</summary>
                <pre>{connectionLogs.join('\n')}</pre>
              </details>
            )}
          </div>
        </Modal>
      </div>
    </Theme>
  );
};

export default Login;
