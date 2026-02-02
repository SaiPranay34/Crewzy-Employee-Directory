
CREATE TABLE IF NOT EXISTS employees (
    id          SERIAL PRIMARY KEY, 
    name        VARCHAR(255) NOT NULL,                      
    email       VARCHAR(255) NOT NULL UNIQUE,               
    role        VARCHAR(100) NOT NULL,                      
    date_joined DATE NOT NULL DEFAULT CURRENT_DATE          
);

