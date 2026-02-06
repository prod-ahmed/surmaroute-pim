import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/user.dart';

class AuthService {
  static const String _usersKey = 'users';
  static const String _currentUserKey = 'current_user';

  // Register a new user
  Future<bool> signUp(String name, String email, String password, {String phone = ''}) async {
    final prefs = await SharedPreferences.getInstance();
    
    // Get existing users
    List<User> users = await _getUsers();
    
    // Check if email already exists
    if (users.any((u) => u.email == email)) {
      return false;
    }
    
    // Create new user
    final newUser = User(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      email: email,
      name: name,
      password: password,
      phone: phone,
    );
    
    users.add(newUser);
    
    // Save users
    final usersJson = users.map((u) => u.toJson()).toList();
    await prefs.setString(_usersKey, json.encode(usersJson));
    
    return true;
  }

  // Sign in user
  Future<User?> signIn(String email, String password) async {
    List<User> users = await _getUsers();
    
    try {
      final user = users.firstWhere(
        (u) => u.email == email && u.password == password,
      );
      
      // Save current user session
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString(_currentUserKey, json.encode(user.toJson()));
      
      return user;
    } catch (e) {
      return null;
    }
  }

  // Get current logged in user
  Future<User?> getCurrentUser() async {
    final prefs = await SharedPreferences.getInstance();
    final userJson = prefs.getString(_currentUserKey);
    
    if (userJson != null) {
      return User.fromJson(json.decode(userJson));
    }
    return null;
  }

  // Sign out
  Future<void> signOut() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_currentUserKey);
  }

  // Check if user is logged in
  Future<bool> isLoggedIn() async {
    final user = await getCurrentUser();
    return user != null;
  }

  // Get all users from storage
  Future<List<User>> _getUsers() async {
    final prefs = await SharedPreferences.getInstance();
    final usersJson = prefs.getString(_usersKey);
    
    if (usersJson != null) {
      final List<dynamic> decoded = json.decode(usersJson);
      return decoded.map((u) => User.fromJson(u)).toList();
    }
    return [];
  }
}
