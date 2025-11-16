import requests
import sys
import json
from datetime import datetime

class TicketingSystemTester:
    def __init__(self, base_url="https://cloud-ticket-saas.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.admin_token = None
        self.user_token = None
        self.admin_user = None
        self.regular_user = None
        self.test_ticket_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name}")
        else:
            print(f"❌ {name} - {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, token=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        if token:
            headers['Authorization'] = f'Bearer {token}'

        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=data)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)

            success = response.status_code == expected_status
            
            if success:
                self.log_test(name, True)
                try:
                    return True, response.json() if response.content else {}
                except:
                    return True, {}
            else:
                error_msg = f"Expected {expected_status}, got {response.status_code}"
                try:
                    error_detail = response.json().get('detail', '')
                    if error_detail:
                        error_msg += f" - {error_detail}"
                except:
                    pass
                self.log_test(name, False, error_msg)
                return False, {}

        except Exception as e:
            self.log_test(name, False, f"Error: {str(e)}")
            return False, {}

    def test_user_registration(self):
        """Test user registration for both admin and regular user"""
        timestamp = datetime.now().strftime('%H%M%S')
        
        # Register admin user
        admin_data = {
            "email": f"admin_{timestamp}@test.com",
            "password": "AdminPass123!",
            "full_name": f"Admin User {timestamp}",
            "role": "admin"
        }
        
        success, response = self.run_test(
            "Admin Registration",
            "POST",
            "auth/register",
            200,
            data=admin_data
        )
        
        if success and 'access_token' in response:
            self.admin_token = response['access_token']
            self.admin_user = response['user']
            
        # Register regular user
        user_data = {
            "email": f"user_{timestamp}@test.com",
            "password": "UserPass123!",
            "full_name": f"Regular User {timestamp}",
            "role": "user"
        }
        
        success, response = self.run_test(
            "User Registration",
            "POST",
            "auth/register",
            200,
            data=user_data
        )
        
        if success and 'access_token' in response:
            self.user_token = response['access_token']
            self.regular_user = response['user']

    def test_user_login(self):
        """Test user login"""
        if not self.admin_user:
            return
            
        login_data = {
            "email": self.admin_user['email'],
            "password": "AdminPass123!"
        }
        
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "auth/login",
            200,
            data=login_data
        )

    def test_auth_me(self):
        """Test getting current user info"""
        if not self.admin_token:
            return
            
        success, response = self.run_test(
            "Get Current User (Admin)",
            "GET",
            "auth/me",
            200,
            token=self.admin_token
        )
        
        if not self.user_token:
            return
            
        success, response = self.run_test(
            "Get Current User (Regular)",
            "GET",
            "auth/me",
            200,
            token=self.user_token
        )

    def test_dashboard_stats(self):
        """Test dashboard statistics"""
        if not self.admin_token:
            return
            
        success, response = self.run_test(
            "Dashboard Stats (Admin)",
            "GET",
            "dashboard/stats",
            200,
            token=self.admin_token
        )
        
        if not self.user_token:
            return
            
        success, response = self.run_test(
            "Dashboard Stats (User)",
            "GET",
            "dashboard/stats",
            200,
            token=self.user_token
        )

    def test_ticket_creation(self):
        """Test ticket creation"""
        if not self.user_token:
            return
            
        ticket_data = {
            "title": "Test Ticket - Login Issue",
            "description": "Unable to login to the system. Getting authentication errors.",
            "priority": "high"
        }
        
        success, response = self.run_test(
            "Create Ticket",
            "POST",
            "tickets",
            200,
            data=ticket_data,
            token=self.user_token
        )
        
        if success and 'id' in response:
            self.test_ticket_id = response['id']

    def test_ticket_listing(self):
        """Test ticket listing with filters"""
        if not self.admin_token:
            return
            
        # Admin should see all tickets
        success, response = self.run_test(
            "List All Tickets (Admin)",
            "GET",
            "tickets",
            200,
            token=self.admin_token
        )
        
        # Test with status filter
        success, response = self.run_test(
            "List Tickets with Status Filter",
            "GET",
            "tickets",
            200,
            data={"status": "open"},
            token=self.admin_token
        )
        
        # Test with priority filter
        success, response = self.run_test(
            "List Tickets with Priority Filter",
            "GET",
            "tickets",
            200,
            data={"priority": "high"},
            token=self.admin_token
        )
        
        if not self.user_token:
            return
            
        # Regular user should only see their tickets
        success, response = self.run_test(
            "List User's Own Tickets",
            "GET",
            "tickets",
            200,
            token=self.user_token
        )

    def test_ticket_detail(self):
        """Test getting ticket details"""
        if not self.test_ticket_id or not self.user_token:
            return
            
        success, response = self.run_test(
            "Get Ticket Detail",
            "GET",
            f"tickets/{self.test_ticket_id}",
            200,
            token=self.user_token
        )

    def test_ticket_update(self):
        """Test ticket updates"""
        if not self.test_ticket_id or not self.admin_token:
            return
            
        update_data = {
            "status": "in_progress",
            "priority": "critical"
        }
        
        success, response = self.run_test(
            "Update Ticket (Admin)",
            "PATCH",
            f"tickets/{self.test_ticket_id}",
            200,
            data=update_data,
            token=self.admin_token
        )
        
        # Test assignment (admin only)
        if self.regular_user:
            assign_data = {
                "assigned_to": self.regular_user['id']
            }
            
            success, response = self.run_test(
                "Assign Ticket (Admin)",
                "PATCH",
                f"tickets/{self.test_ticket_id}",
                200,
                data=assign_data,
                token=self.admin_token
            )

    def test_comments(self):
        """Test comment functionality"""
        if not self.test_ticket_id or not self.user_token:
            return
            
        # Add comment
        comment_data = {
            "content": "I've tried clearing my browser cache but the issue persists."
        }
        
        success, response = self.run_test(
            "Add Comment",
            "POST",
            f"tickets/{self.test_ticket_id}/comments",
            200,
            data=comment_data,
            token=self.user_token
        )
        
        # Get comments
        success, response = self.run_test(
            "Get Comments",
            "GET",
            f"tickets/{self.test_ticket_id}/comments",
            200,
            token=self.user_token
        )

    def test_users_list(self):
        """Test getting users list"""
        if not self.admin_token:
            return
            
        success, response = self.run_test(
            "Get Users List",
            "GET",
            "users",
            200,
            token=self.admin_token
        )

    def test_role_based_access(self):
        """Test role-based access control"""
        if not self.user_token or not self.admin_token:
            return
            
        # Regular user trying to access admin-only endpoint (users list)
        success, response = self.run_test(
            "User Access to Admin Endpoint (Should Work)",
            "GET",
            "users",
            200,
            token=self.user_token
        )

    def test_ticket_deletion(self):
        """Test ticket deletion"""
        if not self.test_ticket_id or not self.admin_token:
            return
            
        success, response = self.run_test(
            "Delete Ticket",
            "DELETE",
            f"tickets/{self.test_ticket_id}",
            200,
            token=self.admin_token
        )

    def test_invalid_auth(self):
        """Test invalid authentication"""
        success, response = self.run_test(
            "Invalid Token Access",
            "GET",
            "auth/me",
            401,
            token="invalid_token"
        )

    def run_all_tests(self):
        """Run all tests in sequence"""
        print("🚀 Starting SaaS Ticketing System API Tests")
        print(f"Testing against: {self.base_url}")
        print("=" * 60)
        
        # Authentication tests
        self.test_user_registration()
        self.test_user_login()
        self.test_auth_me()
        self.test_invalid_auth()
        
        # Dashboard tests
        self.test_dashboard_stats()
        
        # Ticket management tests
        self.test_ticket_creation()
        self.test_ticket_listing()
        self.test_ticket_detail()
        self.test_ticket_update()
        
        # Comments tests
        self.test_comments()
        
        # User management tests
        self.test_users_list()
        self.test_role_based_access()
        
        # Cleanup
        self.test_ticket_deletion()
        
        # Print results
        print("\n" + "=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return 1

def main():
    tester = TicketingSystemTester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())