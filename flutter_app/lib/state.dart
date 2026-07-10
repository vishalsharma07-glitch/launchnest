import 'package:flutter/foundation.dart';
import 'data.dart';

class UploadedProject {
  final String name, area, city, bhk, rera, reraStatus;
  final int price, units;
  const UploadedProject({
    required this.name, required this.area, required this.city, required this.bhk,
    required this.price, required this.units, required this.rera, required this.reraStatus,
  });
}

class AppState extends ChangeNotifier {
  String city = 'Mumbai';
  final savedIds = <String>{'p3', 'p5'};
  String detailId = 'p1';
  Unit? selectedUnit = const Unit(1203, 12, 'C', 'available', 18900000);
  final uploads = <UploadedProject>[];
  final compareIds = ('p1', 'p5');

  void setCity(String c) {
    city = c;
    notifyListeners();
  }

  void toggleSave(String id) {
    savedIds.contains(id) ? savedIds.remove(id) : savedIds.add(id);
    notifyListeners();
  }

  void openDetail(String id) {
    detailId = id;
    notifyListeners();
  }

  void selectUnit(Unit? u) {
    selectedUnit = u;
    notifyListeners();
  }

  void addUpload(UploadedProject p) {
    uploads.insert(0, p);
    notifyListeners();
  }
}
