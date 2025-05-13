#config = { 
## Database configuration 
#'SQLALCHEMY_DATABASE_URL':"mysql+pymysql://wblbjvzzfg:uDIHlb$SQYsCLu6Q@tbw2425-5-ecj-server.mysql.database.azure.com:3306/tbw2425-5-ecj-database", 
## CORS origins 
#'CORS_ORIGINS': [ 
#"https://tbw2425-5-ecj-d9h4cydjc0eaabgz.spaincentral-01.azurewebsites.net", 
## Add other origins as needed 
#], 
#}       


config = { 
    # Database configuration 
    'SQLALCHEMY_DATABASE_URL':"mysql+pymysql://wblbjvzzfg:uDIHlb$SQYsCLu6Q@tbw2425-5-lcc-server.mysql.database.azure.com:3306/tbw2425-5-lcc-database", 
    # CORS origins 
    'CORS_ORIGINS': [ 
        "https://tbw2425-5-lcc-akegb0cybzdncdbe.spaincentral-01.azurewebsites.net",
        # Add other origins as needed 
    ], 
}       