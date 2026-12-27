'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { apiService } from '@/lib/api';

export default function ApiTest() {
  const [testResult, setTestResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const testApi = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.test();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testSimpleApi = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.simpleTest();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testAlternativeApi = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.testAlternative();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testHello = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.hello();
      setTestResult(`Hello result: ${result}`);
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testPing = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.ping();
      setTestResult(`Ping result: ${result}`);
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testUserOrders = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.testUserOrders();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testSimpleFunction = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.simpleTestFunction();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testWhitelist = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.testWhitelist();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testSession = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.checkSession();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testVertexOrders = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.testVertexOrders();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testOrderCreation = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.testOrderCreation();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const listCustomers = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.listCustomers();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const createTestOrder = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.createTestOrder();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const testApiConnectivity = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.testApiConnectivity();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const getAllVertexOrders = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.getAllVertexOrders();
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const checkUser = async () => {
    setIsLoading(true);
    setTestResult('');
    
    try {
      const result = await apiService.checkUser('admin@example.com');
      setTestResult(JSON.stringify(result, null, 2));
    } catch (error) {
      setTestResult(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4">
      <Card>
        <CardHeader>
          <CardTitle>API Connection Test</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            <Button 
              onClick={testApi} 
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Testing...' : 'Test API'}
            </Button>
            
            <Button 
              onClick={testSimpleApi} 
              disabled={isLoading}
              className="w-full"
              variant="outline"
            >
              {isLoading ? 'Testing...' : 'Test Simple API'}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button 
              onClick={testAlternativeApi} 
              disabled={isLoading}
              className="w-full"
              variant="secondary"
            >
              {isLoading ? 'Testing...' : 'Test Alt API'}
            </Button>

            <Button 
              onClick={testHello} 
              disabled={isLoading}
              className="w-full"
              variant="destructive"
            >
              {isLoading ? 'Testing...' : 'Test Hello'}
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-2">
            <Button 
              onClick={testPing} 
              disabled={isLoading}
              className="w-full"
              variant="outline"
            >
              {isLoading ? 'Testing...' : 'Test Ping (Simple)'}
            </Button>

            <Button 
              onClick={testUserOrders} 
              disabled={isLoading}
              className="w-full"
              variant="outline"
            >
              {isLoading ? 'Testing...' : 'Test User Orders API'}
            </Button>

                            <Button
                  onClick={testSimpleFunction}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Testing...' : 'Test Simple Function'}
                </Button>
                <Button
                  onClick={testWhitelist}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Testing...' : 'Test Whitelist'}
                </Button>
                <Button
                  onClick={testVertexOrders}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Testing...' : 'Test Vertex Orders'}
                </Button>
                <Button
                  onClick={testOrderCreation}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Testing...' : 'Test Order Creation'}
                </Button>
                <Button
                  onClick={listCustomers}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Loading...' : 'List Customers'}
                </Button>
                <Button
                  onClick={createTestOrder}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Creating...' : 'Create Test Order'}
                </Button>
                <Button
                  onClick={testApiConnectivity}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Testing...' : 'Test API Connectivity'}
                </Button>
                <Button
                  onClick={getAllVertexOrders}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Loading...' : 'Get All Vertex Orders'}
                </Button>
                <Button
                  onClick={testSession}
                  disabled={isLoading}
                  className="w-full"
                  variant="outline"
                >
                  {isLoading ? 'Testing...' : 'Test Session'}
                </Button>

            <Button 
              onClick={checkUser} 
              disabled={isLoading}
              className="w-full"
              variant="outline"
            >
              {isLoading ? 'Checking...' : 'Check User: admin@example.com'}
            </Button>
          </div>
          
          {testResult && (
            <div className="mt-4">
              <h3 className="font-semibold mb-2">Result:</h3>
              <pre className="bg-gray-100 p-3 rounded text-sm overflow-auto">
                {testResult}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 