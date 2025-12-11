#!/bin/bash

echo "🚀 Radio & TV Potencia - App Launcher"
echo "======================================"
echo ""
echo "Selecciona una opción:"
echo "1) Web (navegador)"
echo "2) Android (emulador)"
echo "3) iOS (simulador)"
echo "4) Expo Go (escanear QR)"
echo "5) Limpiar cache y correr"
echo ""
read -p "Opción (1-5): " option

case $option in
  1)
    npm run web
    ;;
  2)
    npm run android
    ;;
  3)
    npm run ios
    ;;
  4)
    npm start
    ;;
  5)
    npm run reset
    ;;
  *)
    echo "❌ Opción inválida"
    exit 1
    ;;
esac
