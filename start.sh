!/bin/bash 
# Copy production config to FastAPI config 
cp fastapiFolder/config-prod.py fastapiFolder/config.py 
# Start FastAPI server 
fastapi run fastapiFolder/main.py 