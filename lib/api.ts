const BASE_URL = 'http://127.0.0.1:8004';

export interface LoginResponse {
  success_key: number;
  message: string;
  sid?: string;
  api_key?: string;
  api_secret?: string;
  username?: string;
  email?: string;
  role?: Array<{ role: string }>;
}

export interface LoginRequest {
  usr: string;
  pwd: string;
}

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}/api/method/vertex_app.api.${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, defaultOptions);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const formData = new FormData();
    formData.append('usr', credentials.usr);
    formData.append('pwd', credentials.pwd);

    const url = `${this.baseUrl}/api/method/vertex_app.api.login`;
    
    console.log('Attempting login to:', url);
    console.log('Credentials:', { usr: credentials.usr, pwd: '***' });
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        body: formData,
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Response data:', data);
      console.log('Response data type:', typeof data);
      console.log('Response data keys:', data ? Object.keys(data) : 'null');
      
      // Frappe API responses are typically wrapped in a 'message' field
      if (data && data.message) {
        console.log('Extracting message from response:', data.message);
        return data.message;
      }
      
      console.log('Returning raw response data');
      return data;
    } catch (error) {
      console.error('Login request failed:', error);
      throw error;
    }
  }

  // Test endpoint
  async test(): Promise<any> {
    const url = `${this.baseUrl}/api/method/vertex_app.api.test`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Frappe API responses are typically wrapped in a 'message' field
      if (data && data.message) {
        return data.message;
      }
      
      return data;
    } catch (error) {
      console.error('Test request failed:', error);
      throw error;
    }
  }

  // Simple test endpoint
  async simpleTest(): Promise<any> {
    const url = `${this.baseUrl}/api/method/vertex_app.api.simple_test`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Frappe API responses are typically wrapped in a 'message' field
      if (data && data.message) {
        return data.message;
      }
      
      return data;
    } catch (error) {
      console.error('Simple test request failed:', error);
      throw error;
    }
  }

  // Alternative test endpoint (trying different path format)
  async testAlternative(): Promise<any> {
    const url = `${this.baseUrl}/api/method/vertex_app.vertex_app.api.test`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Frappe API responses are typically wrapped in a 'message' field
      if (data && data.message) {
        return data.message;
      }
      
      return data;
    } catch (error) {
      console.error('Alternative test request failed:', error);
      throw error;
    }
  }

  // Hello world test (very simple)
  async hello(): Promise<any> {
    const url = `${this.baseUrl}/api/method/vertex_app.api.hello`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.text(); // Use text() for simple string response
      return data;
    } catch (error) {
      console.error('Hello test request failed:', error);
      throw error;
    }
  }

  // Ping test (very simple string response)
  async ping(): Promise<any> {
    const url = `${this.baseUrl}/api/method/vertex_app.api.ping`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.text(); // Use text() for simple string response
      return data;
    } catch (error) {
      console.error('Ping test request failed:', error);
      throw error;
    }
  }

  // Check if user exists
  async checkUser(username: string): Promise<any> {
    const url = `${this.baseUrl}/api/method/vertex_app.api.check_user`;
    
    try {
      const formData = new FormData();
      formData.append('username', username);
      
      const response = await fetch(url, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Frappe API responses are typically wrapped in a 'message' field
      if (data && data.message) {
        return data.message;
      }
      
      return data;
    } catch (error) {
      console.error('Check user request failed:', error);
      throw error;
    }
  }

  // Add other API methods here as needed
  async getCustomerDebt(): Promise<any> {
    return this.makeRequest('get_customerDebt');
  }

  async getCustomerName(): Promise<any> {
    return this.makeRequest('get_customer_name');
  }

  async getBanner(): Promise<any> {
    return this.makeRequest('get_banner');
  }
}

export const apiService = new ApiService();
export default ApiService; 