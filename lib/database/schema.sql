-- Database schema for School of Dropouts website

-- Clients table
CREATE TABLE IF NOT EXISTS clients (
    id VARCHAR(255) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255),
    phone VARCHAR(50),
    business_name VARCHAR(255),
    business_type VARCHAR(100),
    contact_preference ENUM('email', 'phone', 'whatsapp') DEFAULT 'email',
    compliance_needs JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
    id VARCHAR(255) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category ENUM('start', 'scale', 'resources') NOT NULL,
    service_type VARCHAR(100),
    base_price DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'BWP',
    billing_type ENUM('one-time', 'monthly', 'custom') DEFAULT 'one-time',
    features JSON,
    deliverables JSON,
    requirements JSON,
    timeline VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_category (category),
    INDEX idx_is_active (is_active)
);

-- Service purchases table
CREATE TABLE IF NOT EXISTS service_purchases (
    id VARCHAR(255) PRIMARY KEY,
    client_id VARCHAR(255) NOT NULL,
    service_id VARCHAR(255) NOT NULL,
    payment_id VARCHAR(255) NOT NULL,
    payment_method ENUM('visa', 'orange_money', 'myzaka', 'smega') NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'BWP',
    status ENUM('pending', 'paid', 'in-progress', 'completed') DEFAULT 'pending',
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completion_date TIMESTAMP NULL,
    deliverables JSON,
    metadata JSON,
    
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE RESTRICT,
    
    INDEX idx_client_id (client_id),
    INDEX idx_service_id (service_id),
    INDEX idx_status (status),
    INDEX idx_purchase_date (purchase_date)
);

-- Contact submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
    id VARCHAR(255) PRIMARY KEY,
    client_id VARCHAR(255),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    business_name VARCHAR(255),
    business_type VARCHAR(100),
    message TEXT NOT NULL,
    contact_preference ENUM('email', 'phone', 'whatsapp') DEFAULT 'email',
    compliance_needs JSON,
    source VARCHAR(100) DEFAULT 'contact_form',
    service_id VARCHAR(255),
    status ENUM('new', 'contacted', 'converted', 'closed') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE SET NULL,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL,
    
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_source (source)
);

-- Communications log table
CREATE TABLE IF NOT EXISTS communications (
    id VARCHAR(255) PRIMARY KEY,
    client_id VARCHAR(255) NOT NULL,
    type ENUM('email', 'phone', 'whatsapp', 'meeting') NOT NULL,
    direction ENUM('inbound', 'outbound') NOT NULL,
    subject VARCHAR(500),
    content TEXT,
    status ENUM('sent', 'delivered', 'read', 'replied') DEFAULT 'sent',
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (client_id) REFERENCES clients(id) ON DELETE CASCADE,
    
    INDEX idx_client_id (client_id),
    INDEX idx_type (type),
    INDEX idx_created_at (created_at)
);

-- Resources table
CREATE TABLE IF NOT EXISTS resources (
    id VARCHAR(255) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    excerpt TEXT,
    content LONGTEXT,
    category VARCHAR(100),
    tags JSON,
    difficulty ENUM('beginner', 'intermediate', 'advanced') DEFAULT 'beginner',
    read_time INT DEFAULT 5,
    related_services JSON,
    is_published BOOLEAN DEFAULT FALSE,
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_slug (slug),
    INDEX idx_category (category),
    INDEX idx_is_published (is_published),
    INDEX idx_published_at (published_at)
);

-- Analytics table
CREATE TABLE IF NOT EXISTS analytics (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_type VARCHAR(100) NOT NULL,
    page_path VARCHAR(500),
    user_agent TEXT,
    ip_address VARCHAR(45),
    referrer VARCHAR(500),
    session_id VARCHAR(255),
    user_id VARCHAR(255),
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_event_type (event_type),
    INDEX idx_page_path (page_path),
    INDEX idx_created_at (created_at),
    INDEX idx_session_id (session_id)
);

-- Admin users table (for service management)
CREATE TABLE IF NOT EXISTS admin_users (
    id VARCHAR(255) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role ENUM('admin', 'manager', 'staff') DEFAULT 'staff',
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_is_active (is_active)
);

-- Insert default services
INSERT INTO services (id, title, description, category, service_type, base_price, currency, features, deliverables, requirements, timeline) VALUES
('cipa-registration', 'CIPA Company Registration', 'Complete company registration with Companies and Intellectual Property Authority', 'start', 'legal', 2500.00, 'BWP', 
 '["Name reservation and approval", "Memorandum and Articles preparation", "CIPA filing and registration", "Certificate of Incorporation", "Company seal and statutory books"]',
 '["Certificate of Incorporation", "Memorandum and Articles of Association", "Company seal", "Statutory registers"]',
 '["Proposed company name (3 options)", "Directors and shareholders details", "Registered office address", "Business activity description"]',
 '5-7 business days'),

('burs-tax-registration', 'BURS Tax Registration', 'Complete tax registration with Botswana Unified Revenue Service', 'start', 'tax', 1500.00, 'BWP',
 '["Income tax registration", "VAT registration (if applicable)", "PAYE registration", "Tax clearance certificate", "Ongoing compliance guidance"]',
 '["Tax registration certificate", "Tax clearance certificate", "VAT certificate (if applicable)", "PAYE registration"]',
 '["Certificate of Incorporation", "Business bank account details", "Estimated annual turnover", "Number of employees"]',
 '3-5 business days'),

('trading-license', 'Trading License', 'Obtain trading license from relevant local authorities', 'start', 'licensing', 2000.00, 'BWP',
 '["License application preparation", "Authority liaison and submission", "Compliance verification", "License collection", "Renewal reminders"]',
 '["Trading license certificate", "Compliance documentation", "Renewal schedule", "Authority contact list"]',
 '["Business premises details", "Business activity description", "Certificate of Incorporation", "Tax registration certificate"]',
 '7-14 business days'),

('ppra-tendering', 'PPRA Tendering Codes', 'Register for Public Procurement and Asset Disposal Board tendering', 'start', 'licensing', 3000.00, 'BWP',
 '["PPRA registration", "Tendering codes acquisition", "Supplier database registration", "Tender notification setup", "Bid preparation guidance"]',
 '["PPRA registration certificate", "Tendering codes", "Supplier profile", "Tender alert setup"]',
 '["Company registration documents", "Tax clearance certificate", "Bank account details", "Business capacity statement"]',
 '10-14 business days'),

('digital-marketing-audit', 'Digital Marketing Audit & Strategy', 'Comprehensive digital marketing assessment and strategy development', 'scale', 'marketing', 5000.00, 'BWP',
 '["Current marketing assessment", "Competitor analysis", "Target audience research", "Digital strategy roadmap", "3-month implementation plan"]',
 '["Marketing audit report", "Digital strategy document", "Implementation roadmap", "Performance metrics framework"]',
 '["Current marketing materials", "Business objectives", "Target market information", "Budget parameters"]',
 '7-10 business days'),

('funding-support', 'Funding & Business Plan Development', 'Business plan development and funding application assistance', 'scale', 'funding', 8000.00, 'BWP',
 '["Business model analysis", "Financial projections", "Funding strategy development", "Business plan writing", "Investor pitch preparation"]',
 '["Complete business plan", "Financial projections", "Funding strategy document", "Investor pitch deck"]',
 '["Business financial records", "Market research data", "Funding requirements", "Growth objectives"]',
 '14-21 business days');