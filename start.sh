#!/bin/bash

echo "🚀 Iniciando TruckerOS (Backend + Frontend)..."

# ====== Iniciar Backend (.NET) ======
echo "⚙️ Iniciando backend (TruckerOS)..."
cd TruckerOS
dotnet run &
BACK_PID=$!
cd ..

# ====== Iniciar Frontend (Vite React) ======
echo "🌐 Iniciando frontend (truckeros-frontend)..."
cd truckeros-frontend
npm run dev &
FRONT_PID=$!
cd ..

# ====== Esperar CTRL+C para parar ======
echo "✅ Tudo rodando! (Backend + Frontend)"
echo "➡️ Backend: http://localhost:5228/swagger"
echo "➡️ Frontend: http://localhost:5173"

trap "echo '⛔ Encerrando...'; kill $BACK_PID $FRONT_PID; exit" INT

wait
