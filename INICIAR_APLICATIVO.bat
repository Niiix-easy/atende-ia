@echo off
TITLE Iniciar Plataforma de Atendimento
echo ====================================================
echo INICIANDO A APLICACAO DE ATENDIMENTO
echo ====================================================
echo.
echo Verificando dependencias do Docker...
docker --version >nul 2>&1
IF ERRORLEVEL 1 (
    echo ATENCAO: Docker nao encontrado! Instale o Docker Desktop.
    pause
    exit /b
)

echo.
echo Construindo e iniciando servicos via Docker Compose...
cd codatendechat\codatendechat-main

REM Forcando o recriamento para aplicar as novas portas
docker-compose --env-file .env up -d --build --force-recreate

echo.
IF ERRORLEVEL 1 (
    echo Ocorreu um erro ao tentar subir os containers pelo Docker Compose.
    pause
    exit /b
)

echo ====================================================
echo SERVIDORES INICIADOS COM SUCESSO!
echo ====================================================
echo O frontend esta configurado para porta 4001 (Nova porta)
echo O backend gerencia o painel na porta 4000 (Nova porta)
echo.
echo Acesso sugerido (Painel Admin): http://localhost:4001
echo.
echo Chaves das APIs (Meta, Evolution, Typebot) deixadas flexiveis em:
echo "codatendechat\codatendechat-main\.env"
echo.
echo Voce pode fechar esta janela. Os processos estao rodando no Docker de forma invisivel.
pause
