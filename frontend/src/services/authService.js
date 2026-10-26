import { apiClient } from './apiClient.js';

/**
 * Authentication Service for AI Product Manager Copilot.
 * Connects to the Python FastAPI backend auth endpoint (/api/v1/auth/login).
 * If the backend is unavailable or not running, fails honestly with a documented dependency error.
 */
export const authService = {
  /**
   * Attempt user login.
   * Does NOT fake successful authentication on arbitrary credentials.
   * Requires a running backend service to authenticate credentials.
   */
  async login(identifier, password) {
    const trimmedId = (identifier || '').trim();

    if (!trimmedId) {
      throw new Error('Please enter your email address or user ID.');
    }

    if (!password) {
      throw new Error('Please enter your password.');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    const targetUrl = `${apiClient.defaults.baseURL || 'http://localhost:8000'}/api/v1/auth/login`;

    try {
      const response = await apiClient.post('/api/v1/auth/login', {
        username: trimmedId,
        password,
      });

      const token = response.data?.access_token || response.data?.token;
      const user = response.data?.user || {
        id: response.data?.user_id || 'usr_authenticated',
        email: trimmedId,
        name: response.data?.name || trimmedId.split('@')[0],
        role: response.data?.role || 'Product Manager',
      };

      if (!token) {
        throw new Error('Backend response did not return an access token.');
      }

      localStorage.setItem('ai_pm_auth_token', token);
      localStorage.setItem('ai_pm_auth_user', JSON.stringify(user));
      sessionStorage.removeItem('ai_pm_demo_mode');

      return { success: true, user, token };
    } catch (err) {
      // 401 or 403: backend explicitly rejected credentials
      if (err.status === 401 || err.status === 403) {
        throw new Error('Invalid credentials. Please verify your email/user ID and password.');
      }

      // Backend unreachable, 404, connection refused, or unhandled server error
      const isConnectionIssue =
        !err.status ||
        err.status === 404 ||
        err.status >= 500 ||
        (err.message && (
          err.message.includes('Network Error') ||
          err.message.includes('ECONNREFUSED') ||
          err.message.includes('Failed to fetch')
        ));

      if (isConnectionIssue) {
        const error = new Error(
          `Backend Authentication Unavailable: The FastAPI authentication endpoint (POST /api/v1/auth/login) is not reachable at ${targetUrl}. Real credentials cannot be verified without a running backend server.`
        );
        error.isBackendUnavailable = true;
        error.endpoint = targetUrl;
        throw error;
      }

      throw new Error(err.message || 'An error occurred during authentication.');
    }
  },

  /**
   * Log out the current user and clear stored tokens.
   */
  logout() {
    localStorage.removeItem('ai_pm_auth_token');
    localStorage.removeItem('ai_pm_auth_user');
    sessionStorage.removeItem('ai_pm_demo_mode');
  },

  /**
   * Retrieve the authenticated user from storage if valid.
   */
  getStoredUser() {
    try {
      const stored = localStorage.getItem('ai_pm_auth_user');
      const token = localStorage.getItem('ai_pm_auth_token');
      if (stored && token) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to parse stored user:', e);
    }
    return null;
  },

  /**
   * Get the stored auth token.
   */
  getToken() {
    return localStorage.getItem('ai_pm_auth_token');
  },

  /**
   * Check whether the user has a valid authenticated session.
   */
  isAuthenticated() {
    return Boolean(this.getToken() && this.getStoredUser());
  },

  /**
   * Check whether the current session is explicitly in Demo / Sandbox mode.
   */
  isDemoMode() {
    return sessionStorage.getItem('ai_pm_demo_mode') === 'true';
  },

  /**
   * Enter the interactive Demo / Sandbox mode.
   */
  enterDemoMode() {
    sessionStorage.setItem('ai_pm_demo_mode', 'true');
  },

  /**
   * Exit Demo / Sandbox mode.
   */
  exitDemoMode() {
    sessionStorage.removeItem('ai_pm_demo_mode');
  },
};

export default authService;
