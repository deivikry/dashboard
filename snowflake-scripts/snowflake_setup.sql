-- Establecer el rol correcto
USE ROLE ACCOUNTADMIN;

-- Establecer el warehouse
USE WAREHOUSE COMPUTE_WH;

-- Verificar que todo está configurado
SELECT CURRENT_ROLE(), CURRENT_WAREHOUSE(), CURRENT_DATABASE(), CURRENT_SCHEMA();
USE ROLE ACCOUNTADMIN;
USE WAREHOUSE COMPUTE_WH;
-- =============================================================================
-- SCRIPT: 01_create_table.sql
-- PURPOSE: Create the STUDENT_AI_IMPACT table in Snowflake
-- AUTHOR: Bases de Datos Masivas
-- =============================================================================

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS STUDENT_DASHBOARD;

-- Use the database
USE DATABASE STUDENT_DASHBOARD;

-- Create schema if not exists
CREATE SCHEMA IF NOT EXISTS STUDENT_DASHBOARD.RAW;

-- Use the schema
USE SCHEMA STUDENT_DASHBOARD.RAW;

-- Create the main table for AI student impact data
CREATE OR REPLACE TABLE STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT (
    STUDENT_ID                 NUMBER(6)      PRIMARY KEY,
    MAJOR_CATEGORY            VARCHAR(50)    NOT NULL,
    YEAR_OF_STUDY             VARCHAR(20)    NOT NULL,
    PRE_SEMESTER_GPA          FLOAT,
    WEEKLY_GENAI_HOURS        FLOAT,
    PRIMARY_USE_CASE          VARCHAR(50),
    PROMPT_ENGINEERING_SKILL  VARCHAR(20),
    TOOL_DIVERSITY            NUMBER(1),
    PAID_SUBSCRIPTION         BOOLEAN,
    TRADITIONAL_STUDY_HOURS   FLOAT,
    PERCEIVED_AI_DEPENDENCY   NUMBER(1),
    INSTITUTIONAL_POLICY      VARCHAR(50),
    ANXIETY_LEVEL_DURING_EXAMS NUMBER(1),
    POST_SEMESTER_GPA         FLOAT,
    SKILL_RETENTION_SCORE     FLOAT,
    BURNOUT_RISK_LEVEL        VARCHAR(10)
);

-- Create stage for CSV upload
CREATE OR REPLACE STAGE STUDENT_DASHBOARD.RAW.STUDENT_STAGE;

-- =============================================================================
-- SCRIPT: 02_copy_into.sql
-- PURPOSE: Load CSV data into STUDENT_AI_IMPACT table
-- NOTE: Upload the CSV file to the stage first, then run this script
-- =============================================================================

-- Option A: If file is in local staging area (SnowSQL)
-- PUT file://C:/path/to/ai_student_impact_dataset.csv @STUDENT_STAGE AUTO_COMPRESS=TRUE;

-- Option B: Load data from internal stage
COPY INTO STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT
FROM '@STUDENT_STAGE/ai_student_impact_dataset (1).csv'
FILE_FORMAT = (TYPE = 'CSV' FIELD_OPTIONALLY_ENCLOSED_BY = '"' SKIP_HEADER = 1)
ON_ERROR = 'CONTINUE';

-- Verify data loaded
SELECT COUNT(*) AS total_rows FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT;


-- =============================================================================
-- SCRIPT: 03_views.sql
-- PURPOSE: Create analytical views for dashboard queries
-- =============================================================================

-- View: KPI summary metrics
CREATE OR REPLACE VIEW STUDENT_DASHBOARD.RAW.VW_KPI_SUMMARY AS
SELECT 
    COUNT(*) AS TOTAL_STUDENTS,
    ROUND(AVG(POST_SEMESTER_GPA - PRE_SEMESTER_GPA), 3) AS AVG_GPA_DELTA,
    ROUND(AVG(WEEKLY_GENAI_HOURS), 2) AS AVG_GENAI_HOURS,
    ROUND(SUM(CASE WHEN BURNOUT_RISK_LEVEL = 'High' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 1) AS BURNOUT_HIGH_PCT,
    ROUND(AVG(SKILL_RETENTION_SCORE), 1) AS AVG_SKILL_RETENTION,
    (SELECT PRIMARY_USE_CASE 
     FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT 
     GROUP BY PRIMARY_USE_CASE 
     ORDER BY COUNT(*) DESC LIMIT 1) AS TOP_USE_CASE
FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT;

-- View: GPA by major category
CREATE OR REPLACE VIEW STUDENT_DASHBOARD.RAW.VW_GPA_BY_MAJOR AS
SELECT 
    MAJOR_CATEGORY,
    ROUND(AVG(PRE_SEMESTER_GPA), 2) AS AVG_PRE_GPA,
    ROUND(AVG(POST_SEMESTER_GPA), 2) AS AVG_POST_GPA,
    ROUND(AVG(POST_SEMESTER_GPA - PRE_SEMESTER_GPA), 3) AS AVG_GPA_DELTA,
    COUNT(*) AS STUDENT_COUNT
FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT
GROUP BY MAJOR_CATEGORY
ORDER BY MAJOR_CATEGORY;

-- View: Burnout risk distribution
CREATE OR REPLACE VIEW STUDENT_DASHBOARD.RAW.VW_BURNOUT_DISTRIBUTION AS
SELECT 
    BURNOUT_RISK_LEVEL,
    COUNT(*) AS COUNT,
    ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 1) AS PERCENTAGE
FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT
GROUP BY BURNOUT_RISK_LEVEL
ORDER BY CASE BURNOUT_RISK_LEVEL 
    WHEN 'Low' THEN 1 WHEN 'Medium' THEN 2 WHEN 'High' THEN 3 END;