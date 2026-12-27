const BASE_URL = 'http://127.0.0.1:8004';

export interface LoginResponse {
  success_key: number;
  message: string;
  sid?: string;
  api_key?: string;
  api_secret?: string;
  username?: string;
  email?: string;
  full_name?: string;
  role?: Array<{ role: string }>;
}

export interface LoginRequest {
  usr: string;
  pwd: string;
}

class ApiService {
  private baseUrl: string;
  private sessionId: string | null = null;

  constructor(baseUrl: string = BASE_URL) {
    this.baseUrl = baseUrl;
  }

  setSessionId(sessionId: string) {
    console.log(`Setting session ID: ${sessionId}`);
    this.sessionId = sessionId;
    console.log(`Session ID set to: ${this.sessionId}`);
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}/api/method/vertex_app.api.${endpoint}`;
    
    console.log(`=== Making request to: ${endpoint} ===`);
    console.log(`URL: ${url}`);
    console.log(`Current sessionId: ${this.sessionId}`);
    console.log(`Current cookies: ${document.cookie}`);
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      credentials: 'include', // Include cookies for session authentication
      ...options,
    };

    // Add session ID to cookies if available
    if (this.sessionId) {
      // Frappe expects the sid cookie with specific format
      // Set the cookie for the backend domain
      document.cookie = `sid=${this.sessionId}; path=/; SameSite=Lax`;
      console.log(`Set cookie: sid=${this.sessionId}`);
      
      // Also try setting with the full cookie format that Frappe expects
      const fullCookie = `sid=${this.sessionId}; path=/; SameSite=Lax; Secure=false`;
      document.cookie = fullCookie;
      
      // Frappe also accepts the session ID in headers
      defaultOptions.headers = {
        ...defaultOptions.headers,
        'X-Frappe-Session': this.sessionId,
        'X-Session-Id': this.sessionId,
      };
      
      console.log(`Added session headers: ${this.sessionId}`);
    } else {
      console.log('No session ID available');
    }

    console.log(`Final cookies: ${document.cookie}`);
    console.log(`Request headers:`, defaultOptions.headers);

    try {
      const response = await fetch(url, defaultOptions);
      
      console.log(`Response status: ${response.status}`);
      console.log(`Response headers:`, response.headers);
      
      if (!response.ok) {
        console.error(`Request failed with status: ${response.status}`);
        console.error(`Response URL: ${response.url}`);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log(`Response data:`, data);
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
        console.log('Message keys:', Object.keys(data.message));
        
        // Set session ID for future requests
        if (data.message.sid) {
          console.log('Found sid in response:', data.message.sid);
          this.setSessionId(data.message.sid);
          
          // Also set the cookie immediately after login
          document.cookie = `sid=${data.message.sid}; path=/; SameSite=Lax`;
          console.log('Set cookie immediately after login');
        } else {
          console.log('No sid found in response');
          console.log('Available fields:', Object.keys(data.message));
          
          // Check if sid is in the root response
          if (data.sid) {
            console.log('Found sid in root response:', data.sid);
            this.setSessionId(data.sid);
            document.cookie = `sid=${data.sid}; path=/; SameSite=Lax`;
          }
        }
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

  async checkSession(): Promise<any> {
    const url = `${this.baseUrl}/api/method/vertex_app.api.check_session`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        credentials: 'include',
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
      console.error('Check session request failed:', error);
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

  async testUserOrders(): Promise<any> {
    return this.makeRequest('test_user_orders');
  }

  async simpleTestFunction(): Promise<any> {
    return this.makeRequest('simple_test_function');
  }

  async testWhitelist(): Promise<any> {
    return this.makeRequest('test_whitelist');
  }

  async testVertexOrders(): Promise<any> {
    return this.makeRequest('test_vertex_orders');
  }



  async getVertexOrders(): Promise<any> {
    return this.makeRequest('get_vertex_orders');
  }

  async insertVertexOrder(orderData: any): Promise<any> {
    return this.makeRequest('insert_vertex_order', {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
  }

  async testOrderCreation(): Promise<any> {
    return this.makeRequest('test_order_creation');
  }

  async listCustomers(): Promise<any> {
    return this.makeRequest('list_customers');
  }

  async createTestOrder(): Promise<any> {
    return this.makeRequest('create_test_order');
  }

  async getSalesInvoices(): Promise<any> {
    return this.makeRequest('get_sales_invoices');
  }

  async getAllVertexOrders(): Promise<any> {
    return this.makeRequest('get_all_vertex_orders');
  }

  async testApiConnectivity(): Promise<any> {
    return this.makeRequest('test_api_connectivity');
  }
}

export const apiService = new ApiService();
export default ApiService; 