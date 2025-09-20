#!/usr/bin/env python3
"""
Backend API Testing Suite for Radio & TV Potencia Mobile App
Tests FastAPI backend endpoints, MongoDB connectivity, and CORS configuration
"""

import requests
import json
import time
from datetime import datetime
from typing import Dict, Any
import uuid

class BackendTester:
    def __init__(self):
        # Use the production URL from frontend/.env
        self.base_url = "https://radio-movies-hub.preview.emergentagent.com/api"
        self.session = requests.Session()
        self.test_results = []
        
    def log_test(self, test_name: str, success: bool, details: str = "", response_data: Any = None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat(),
            "response_data": response_data
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {details}")
        if response_data and not success:
            print(f"   Response: {response_data}")
    
    def test_api_health(self):
        """Test basic API connectivity and health check"""
        try:
            response = self.session.get(f"{self.base_url}/", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("message") == "Hello World":
                    self.log_test("API Health Check", True, f"API is responding correctly (status: {response.status_code})", data)
                    return True
                else:
                    self.log_test("API Health Check", False, f"Unexpected response content", data)
                    return False
            else:
                self.log_test("API Health Check", False, f"HTTP {response.status_code}: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("API Health Check", False, f"Connection error: {str(e)}")
            return False
    
    def test_cors_configuration(self):
        """Test CORS headers and preflight requests"""
        try:
            # Test preflight request
            headers = {
                'Origin': 'https://radio-movies-hub.preview.emergentagent.com',
                'Access-Control-Request-Method': 'POST',
                'Access-Control-Request-Headers': 'Content-Type'
            }
            
            response = self.session.options(f"{self.base_url}/status", headers=headers, timeout=10)
            
            cors_headers = {
                'Access-Control-Allow-Origin': response.headers.get('Access-Control-Allow-Origin'),
                'Access-Control-Allow-Methods': response.headers.get('Access-Control-Allow-Methods'),
                'Access-Control-Allow-Headers': response.headers.get('Access-Control-Allow-Headers')
            }
            
            # CORS is working if we get any Allow-Origin header back
            if cors_headers['Access-Control-Allow-Origin']:
                self.log_test("CORS Configuration", True, "CORS properly configured", cors_headers)
                return True
            else:
                self.log_test("CORS Configuration", False, "CORS not properly configured", cors_headers)
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("CORS Configuration", False, f"CORS test failed: {str(e)}")
            return False
    
    def test_create_status_check(self):
        """Test POST /api/status endpoint"""
        try:
            # Create realistic test data
            test_data = {
                "client_name": "Radio Potencia Mobile App"
            }
            
            response = self.session.post(
                f"{self.base_url}/status",
                json=test_data,
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                
                # Validate response structure
                required_fields = ["id", "client_name", "timestamp"]
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    # Validate data types and values
                    if (isinstance(data["id"], str) and 
                        data["client_name"] == test_data["client_name"] and
                        isinstance(data["timestamp"], str)):
                        
                        self.log_test("Create Status Check", True, 
                                    f"Status check created successfully with ID: {data['id']}", data)
                        return data["id"]  # Return ID for further testing
                    else:
                        self.log_test("Create Status Check", False, 
                                    "Response data validation failed", data)
                        return None
                else:
                    self.log_test("Create Status Check", False, 
                                f"Missing required fields: {missing_fields}", data)
                    return None
            else:
                self.log_test("Create Status Check", False, 
                            f"HTTP {response.status_code}: {response.text}")
                return None
                
        except requests.exceptions.RequestException as e:
            self.log_test("Create Status Check", False, f"Request failed: {str(e)}")
            return None
    
    def test_get_status_checks(self):
        """Test GET /api/status endpoint"""
        try:
            response = self.session.get(f"{self.base_url}/status", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    self.log_test("Get Status Checks", True, 
                                f"Retrieved {len(data)} status checks", 
                                {"count": len(data), "sample": data[:2] if data else []})
                    return data
                else:
                    self.log_test("Get Status Checks", False, 
                                "Response is not a list", data)
                    return None
            else:
                self.log_test("Get Status Checks", False, 
                            f"HTTP {response.status_code}: {response.text}")
                return None
                
        except requests.exceptions.RequestException as e:
            self.log_test("Get Status Checks", False, f"Request failed: {str(e)}")
            return None
    
    def test_data_persistence(self, created_id: str = None):
        """Test MongoDB data persistence"""
        if not created_id:
            self.log_test("Data Persistence", False, "No created ID available for persistence test")
            return False
            
        try:
            # Wait a moment for data to be persisted
            time.sleep(1)
            
            # Retrieve all status checks
            status_checks = self.test_get_status_checks()
            
            if status_checks is not None:
                # Look for our created record
                found_record = None
                for record in status_checks:
                    if record.get("id") == created_id:
                        found_record = record
                        break
                
                if found_record:
                    self.log_test("Data Persistence", True, 
                                f"Created record found in database with ID: {created_id}", 
                                found_record)
                    return True
                else:
                    self.log_test("Data Persistence", False, 
                                f"Created record with ID {created_id} not found in database")
                    return False
            else:
                self.log_test("Data Persistence", False, "Could not retrieve status checks for persistence test")
                return False
                
        except Exception as e:
            self.log_test("Data Persistence", False, f"Persistence test failed: {str(e)}")
            return False
    
    def test_error_handling(self):
        """Test API error handling"""
        try:
            # Test invalid JSON
            response = self.session.post(
                f"{self.base_url}/status",
                data="invalid json",
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code in [400, 422]:  # FastAPI returns 422 for validation errors
                self.log_test("Error Handling - Invalid JSON", True, 
                            f"Properly handled invalid JSON with status {response.status_code}")
            else:
                self.log_test("Error Handling - Invalid JSON", False, 
                            f"Unexpected status code {response.status_code} for invalid JSON")
            
            # Test missing required field
            response = self.session.post(
                f"{self.base_url}/status",
                json={},  # Missing client_name
                headers={"Content-Type": "application/json"},
                timeout=10
            )
            
            if response.status_code == 422:  # FastAPI validation error
                self.log_test("Error Handling - Missing Field", True, 
                            "Properly handled missing required field")
                return True
            else:
                self.log_test("Error Handling - Missing Field", False, 
                            f"Unexpected status code {response.status_code} for missing field")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_test("Error Handling", False, f"Error handling test failed: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run comprehensive backend test suite"""
        print("=" * 60)
        print("RADIO & TV POTENCIA BACKEND API TEST SUITE")
        print("=" * 60)
        print(f"Testing backend at: {self.base_url}")
        print(f"Test started at: {datetime.now().isoformat()}")
        print("-" * 60)
        
        # Test sequence
        tests_passed = 0
        total_tests = 6
        
        # 1. Basic connectivity
        if self.test_api_health():
            tests_passed += 1
        
        # 2. CORS configuration
        if self.test_cors_configuration():
            tests_passed += 1
        
        # 3. Create status check
        created_id = self.test_create_status_check()
        if created_id:
            tests_passed += 1
        
        # 4. Get status checks
        if self.test_get_status_checks():
            tests_passed += 1
        
        # 5. Data persistence
        if self.test_data_persistence(created_id):
            tests_passed += 1
        
        # 6. Error handling
        if self.test_error_handling():
            tests_passed += 1
        
        # Summary
        print("-" * 60)
        print(f"TEST SUMMARY: {tests_passed}/{total_tests} tests passed")
        print(f"Success rate: {(tests_passed/total_tests)*100:.1f}%")
        
        if tests_passed == total_tests:
            print("🎉 ALL TESTS PASSED - Backend is fully functional!")
            return True
        else:
            print("⚠️  Some tests failed - Backend needs attention")
            return False

def main():
    """Main test execution"""
    tester = BackendTester()
    success = tester.run_all_tests()
    
    # Return results for programmatic use
    return {
        "success": success,
        "results": tester.test_results,
        "base_url": tester.base_url
    }

if __name__ == "__main__":
    main()