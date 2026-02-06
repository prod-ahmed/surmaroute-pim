class User {
  final String id;
  final String email;
  final String name;
  final String password;
  final String phone;
  final bool isVerified;
  final int score;
  final int trips;
  final double miles;

  User({
    required this.id,
    required this.email,
    required this.name,
    required this.password,
    this.phone = '',
    this.isVerified = false,
    this.score = 0,
    this.trips = 0,
    this.miles = 0,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'name': name,
      'password': password,
      'phone': phone,
      'isVerified': isVerified,
      'score': score,
      'trips': trips,
      'miles': miles,
    };
  }

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      email: json['email'],
      name: json['name'],
      password: json['password'] ?? '',
      phone: json['phone'] ?? '',
      isVerified: json['isVerified'] ?? false,
      score: json['score'] ?? 0,
      trips: json['trips'] ?? 0,
      miles: (json['miles'] ?? 0).toDouble(),
    );
  }
}
