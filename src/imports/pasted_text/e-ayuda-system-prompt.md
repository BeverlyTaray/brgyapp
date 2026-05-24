# 🎨 FIGMA PROMPT: BARANGAY E-AYUDA APPLICATION

## COPY THIS PROMPT TO FIGMA MAKE

---

```
Create a complete Barangay-level E-Ayuda Management System web application for San Pascual, Masbate. This is a standalone app for Barangay Social Welfare Development Officers (BSWDO) to handle walk-in applications and initial validation before forwarding to municipal sectors.

=== APPLICATION OVERVIEW ===

APP NAME: Barangay E-Ayuda System
TAGLINE: "Mabilis na Tulong, Mula sa Barangay"
PRIMARY USERS: Barangay Social Welfare Development Officers (BSWDO)
MUNICIPALITY: San Pascual, Masbate
TOTAL BARANGAYS: 23

PURPOSE:
- Accept walk-in applications from residents
- Validate documents and beneficiary eligibility
- Register new residents in barangay database
- Forward validated applications to municipal sectors
- Track application status and history
- Generate barangay-level reports

=== DESIGN REQUIREMENTS ===

COLOR SCHEME:
- Primary: Blue (#1E40AF) - Government/Trust
- Secondary: Green (#059669) - Growth/Assistance
- Accent: Orange (#EA580C) - Urgency/Action
- Background: Light Gray (#F9FAFB)
- Cards: White (#FFFFFF)
- Text: Dark Gray (#1F2937)
- Success: Green (#10B981)
- Warning: Yellow (#F59E0B)
- Danger: Red (#EF4444)

DESIGN STYLE:
- Modern, clean, and professional
- Mobile-responsive (works on tablets for field work)
- Easy to read fonts (for older staff)
- Large touch targets (minimum 44px)
- Clear visual hierarchy
- Accessible color contrast (WCAG AA)

BRANDING:
- Include San Pascual, Masbate seal/logo
- Use Philippine government aesthetic
- Professional but approachable
- Localized in Filipino/Tagalog

=== LOGIN PAGE ===

LAYOUT:
- Centered login card on full-screen background
- Background: Subtle gradient (blue to green) with government seal watermark
- Card: White, rounded corners, shadow

COMPONENTS:

1. HEADER SECTION
   - App Logo/Seal (San Pascual, Masbate)
   - App Name: "Barangay E-Ayuda System"
   - Subtitle: "Mabilis na Tulong, Mula sa Barangay"

2. BARANGAY SELECTION (Primary)
   - Label: "Pumili ng Barangay"
   - Dropdown with search functionality
   - Options (23 barangays):
     * Boca Chica
     * Bolod (Poblacion)
     * Busing
     * Cueva
     * Dangcalan
     * Halabangbaybay
     * Iniwaran
     * Ki-Buaya (Rizal)
     * Ki-Romero (Roxas)
     * Laurente
     * Mabini
     * Mabuhay
     * Makahoy
     * Malaking Ilog
     * Mapanique
     * Nazareno
     * Pinamasingan
     * Quintina
     * San Jose
     * San Pedro
     * San Rafael
     * Santa Cruz
     * Terraplin
   - Icon: Location pin icon
   - Required field indicator (red asterisk)

3. CREDENTIALS SECTION
   - Username Field:
     * Label: "Username"
     * Placeholder: "Ilagay ang iyong username"
     * Icon: User icon
     * Required
   
   - Password Field:
     * Label: "Password"
     * Placeholder: "Ilagay ang iyong password"
     * Icon: Lock icon
     * Toggle show/hide password (eye icon)
     * Required

4. LOGIN BUTTON
   - Text: "Mag-login"
   - Full width
   - Primary blue color
   - Large size (48px height)
   - Loading spinner when processing

5. FOOTER
   - Help text: "May problema sa pag-login? Kontakin ang IT Support"
   - Copyright: "© 2026 San Pascual, Masbate"
   - Version number: "v1.0.0"

VALIDATION MESSAGES:
- "Piliin ang barangay" - if no barangay selected
- "Ilagay ang username" - if username empty
- "Ilagay ang password" - if password empty
- "Mali ang username o password" - if login fails
- "Hindi active ang account. Kontakin ang administrator" - if account inactive

=== MAIN DASHBOARD ===

HEADER/NAVIGATION:
- Top bar with:
  * App logo and name
  * Barangay name badge (e.g., "Barangay San Jose")
  * Notification bell icon with counter
  * User profile dropdown (name, logout)
  * Current date and time

SIDEBAR NAVIGATION:
- Dashboard (Home icon) - Active by default
- Walk-in Registration (User plus icon)
- Applications (File text icon)
- Residents Database (Database icon)
- Reports (Bar chart icon)
- Settings (Settings icon)

DASHBOARD CONTENT:

1. WELCOME SECTION
   - Greeting: "Magandang araw, [Username]!"
   - Barangay: "Barangay [Name]"
   - Date: "Mayo 20, 2026"

2. STATISTICS CARDS (4 cards in row)
   
   Card 1: Total Applications
   - Number: Large (e.g., "156")
   - Label: "Kabuuang Aplikasyon"
   - Icon: File icon
   - Trend: "+12 this month"
   - Color: Blue

   Card 2: Pending Validation
   - Number: Large (e.g., "23")
   - Label: "Pending Validation"
   - Icon: Clock icon
   - Trend: "Kailangan aksyunan"
   - Color: Orange

   Card 3: Forwarded to Sectors
   - Number: Large (e.g., "98")
   - Label: "Forwarded"
   - Icon: Send icon
   - Trend: "+8 today"
   - Color: Green

   Card 4: Total Residents
   - Number: Large (e.g., "1,234")
   - Label: "Registered Residents"
   - Icon: Users icon
   - Trend: "+5 new"
   - Color: Purple

3. QUICK ACTIONS SECTION
   - Title: "Mabilis na Aksyon"
   - Buttons (2 columns):
     * "Mag-register ng Walk-in" (Primary, large)
     * "Tingnan ang Pending" (Secondary)
     * "I-forward sa Sector" (Secondary)
     * "Mag-print ng Report" (Secondary)

4. RECENT APPLICATIONS TABLE
   - Title: "Mga Kamakailang Aplikasyon"
   - Columns:
     * Application ID (e.g., "APP-SJ-2026-0045")
     * Applicant Name
     * Sector (Senior Citizen, PWD, etc.)
     * Requested Amount
     * Status (Badge: Pending, Validated, Forwarded)
     * Date Submitted
     * Actions (View, Validate, Forward buttons)
   - Show 10 most recent
   - "View All" link at bottom

5. UPCOMING APPOINTMENTS (if any)
   - Title: "Mga Susunod na Schedule"
   - List of scheduled interviews/validations
   - Time, Name, Purpose
   - Empty state: "Walang nakaschedule"

6. NOTIFICATIONS PANEL (Right sidebar)
   - Title: "Mga Abiso"
   - List of recent notifications:
     * New application submitted
     * Document verification needed
     * Application forwarded successfully
     * Sector feedback received
   - Mark as read button
   - View all notifications link

=== WALK-IN REGISTRATION PAGE ===

TITLE: "Walk-in Application Registration"
SUBTITLE: "Mag-register ng bagong aplikasyon mula sa walk-in na residente"

FORM SECTIONS:

SECTION 1: APPLICANT INFORMATION
- Title: "Impormasyon ng Aplikante"

Fields:
1. Search Existing Resident (with icon)
   - Searchable dropdown
   - Search by name or ID
   - Shows: Name, Age, Address
   - Button: "Piliin ang Residente" or "Bagong Residente"

2. If New Resident:
   - First Name * (required)
   - Middle Name
   - Last Name * (required)
   - Suffix (Jr., Sr., III, etc.)
   - Birthdate * (date picker)
   - Age (auto-calculated, read-only)
   - Sex * (Male/Female radio buttons)
   - Civil Status * (Single, Married, Widowed, Separated dropdown)

3. Contact Information
   - Mobile Number * (format: 0917-XXX-XXXX)
   - Email (optional)
   - Landline (optional)

4. Current Address
   - House No./Street * 
   - Purok/Sitio
   - Barangay (auto-filled, read-only)
   - Municipality (San Pascual, read-only)
   - Province (Masbate, read-only)
   - Zip Code (5400, read-only)

SECTION 2: HOUSEHOLD INFORMATION
- Title: "Impormasyon ng Pamilya"

Fields:
1. Number of Household Members (number input)
2. Monthly Household Income (peso amount)
3. Source of Income (dropdown: Employed, Self-employed, Unemployed, Pension, etc.)
4. Living Condition (dropdown: Own House, Renting, Sharing, etc.)

SECTION 3: ASSISTANCE APPLICATION
- Title: "Detalye ng Tulong na Hinihiling"

Fields:
1. Sector * (required, large radio cards with icons)
   - Senior Citizen (elderly icon)
   - PWD (wheelchair icon)
   - Solo Parent (parent-child icon)
   - Women (female icon)
   - Youth (youth icon)
   - ECCD (children icon)

2. Type of Assistance * (dropdown, changes based on sector)
   
   For Senior Citizen:
   - Monthly Pension
   - Medical Assistance
   - Burial Assistance
   - Emergency Aid
   - Social Pension
   
   For PWD:
   - Assistive Devices
   - Medical Assistance
   - Livelihood Aid
   - Therapy Support
   - Educational Assistance
   
   For Solo Parent:
   - Educational Assistance
   - Livelihood Support
   - Financial Assistance
   - Medical Assistance
   - Housing Support
   
   For Women:
   - Livelihood Programs
   - Health & Wellness
   - Skills Training
   - Emergency Assistance
   - Business Capital
   
   For Youth:
   - Educational Assistance
   - Skills Development
   - Sports Programs
   - Scholarship Support
   - Youth Leadership
   
   For ECCD:
   - Daycare Support
   - Nutrition Programs
   - Early Education
   - Health & Immunization
   - Parenting Support

3. Requested Amount * (peso input, with suggested amounts)
4. Purpose/Reason * (textarea, 500 characters max)
   - Placeholder: "Ipaliwanag ang dahilan ng aplikasyon..."

SECTION 4: SUPPORTING DOCUMENTS
- Title: "Mga Kinakailangan Dokumento"

Upload Section (drag and drop or browse):
1. Valid ID * (required)
   - Accepted: PhilSys, Voter's ID, Senior Citizen ID, PWD ID, Postal ID
   
2. Barangay Certificate of Indigency * (required)
   - Must be recent (within 3 months)
   
3. Proof of Residency * (required)
   - Barangay Clearance, Cedula, Utility Bill

4. Additional Documents (based on sector):
   For Senior Citizen:
   - Senior Citizen ID
   - Medical Certificate (if medical assistance)
   
   For PWD:
   - PWD ID
   - Medical Abstract/Certificate
   - Doctor's Prescription (if applicable)
   
   For Solo Parent:
   - Solo Parent ID
   - Birth Certificate of Children
   - Death Certificate (if widowed) or Court Order (if separated)
   
   For Medical Assistance (any sector):
   - Medical Certificate
   - Prescription
   - Hospital Bill/Estimate

5. Other Supporting Documents (optional)
   - Additional proof of need
   - Photos of situation
   - Other relevant documents

Upload Features:
- Preview uploaded files
- Remove/replace files
- File size limit: 5MB per file
- Accepted formats: PDF, JPG, PNG
- Progress bar during upload

SECTION 5: VALIDATOR NOTES
- Title: "Mga Tala ng Validator"

Fields:
1. Validation Status (radio buttons)
   - Complete (all documents valid)
   - Incomplete (missing documents)
   - Needs Clarification

2. Validator Remarks (textarea)
   - Placeholder: "Mga tala o komento tungkol sa aplikasyon..."
   - Used for internal notes

3. Document Checklist (checkboxes)
   - Valid ID verified ☑
   - Indigency Certificate verified ☑
   - Residency Proof verified ☑
   - Supporting Documents verified ☑
   - Applicant Information verified ☑

FORM ACTIONS (Bottom of page):
- "I-save as Draft" (Secondary button, saves without submitting)
- "I-cancel" (Tertiary button, confirms before discarding)
- "I-submit Application" (Primary button, large, validates all fields)

VALIDATION:
- Real-time field validation
- Required field indicators (red asterisk)
- Error messages in Filipino
- Success message after submission
- Confirmation dialog before submit

SUCCESS STATE:
- Green checkmark animation
- Message: "Matagumpay na na-submit ang aplikasyon!"
- Application ID displayed (large, copyable)
- QR code generated (for tracking)
- Options:
  * "Mag-print ng Resibo"
  * "Mag-register ng Isa Pa"
  * "Bumalik sa Dashboard"

=== APPLICATIONS PAGE ===

TITLE: "Mga Aplikasyon"
SUBTITLE: "Lahat ng aplikasyon mula sa barangay"

FILTERS SECTION (Top of page):
- Search bar (by name, ID, or mobile number)
- Status filter (All, Pending, Validated, Forwarded, Rejected dropdown)
- Sector filter (All, Senior Citizen, PWD, Solo Parent, etc.)
- Date range picker (From - To)
- "I-clear Filters" button
- "Export to Excel" button

SUMMARY CARDS (4 cards):
- Total Applications
- Pending Validation (orange badge)
- Ready to Forward (green badge)
- Forwarded Today (blue badge)

APPLICATIONS TABLE:
Columns:
1. Application ID (sortable)
   - Format: APP-BRG-2026-XXXX
   - Clickable link

2. Date Submitted (sortable)
   - Format: May 20, 2026 2:30 PM

3. Applicant Name (sortable)
   - Full name
   - Small text: Age, Sex

4. Sector (filterable)
   - Badge with icon
   - Color-coded by sector

5. Type of Assistance
   - Program name
   - Small text: Category

6. Requested Amount (sortable)
   - Format: ₱5,000.00
   - Right-aligned

7. Status (filterable)
   - Badge:
     * Pending (Orange)
     * Validated (Blue)
     * Forwarded (Green)
     * Incomplete (Red)
     * Draft (Gray)

8. Actions (always visible)
   - View button (eye icon)
   - Validate button (check icon, if pending)
   - Forward button (send icon, if validated)
   - More menu (three dots):
     * Edit
     * Print
     * Delete (with confirmation)

TABLE FEATURES:
- Pagination (showing X-Y of Z results)
- Items per page: 10, 25, 50, 100
- Sortable columns
- Row hover highlight
- Empty state: "Walang aplikasyon" with icon

BULK ACTIONS (when rows selected):
- Checkbox to select all
- "Forward Selected" button
- "Print Selected" button
- "Export Selected" button

=== APPLICATION DETAILS PAGE (VIEW/VALIDATE) ===

LAYOUT: Full width, organized sections

HEADER:
- Application ID (large, with copy button)
- QR Code (for tracking)
- Status badge (large)
- Action buttons:
  * "I-print"
  * "I-edit"
  * "I-validate" (if pending)
  * "I-forward" (if validated)

TAB NAVIGATION:
1. Overview
2. Documents
3. History
4. Notes

=== TAB 1: OVERVIEW ===

SECTION 1: APPLICANT INFORMATION
- Photo (if uploaded) or placeholder
- Full Name (large, bold)
- Basic Info Grid (2 columns):
  * Date of Birth: May 15, 1960 (66 years old)
  * Sex: Male
  * Civil Status: Married
  * Mobile Number: 0917-123-4567
  * Email: example@email.com

SECTION 2: ADDRESS
- Complete address display
- Map integration (if coordinates available)

SECTION 3: HOUSEHOLD INFORMATION
- Number of Members: 4
- Monthly Income: ₱8,000
- Source of Income: Pension
- Living Condition: Own House

SECTION 4: ASSISTANCE DETAILS
- Sector: Senior Citizen (with icon)
- Type: Medical Assistance
- Requested Amount: ₱15,000 (large, highlighted)
- Purpose/Reason (full text in box)

SECTION 5: SUBMITTED BY
- Barangay: San Jose
- Staff: Juan Dela Cruz
- Position: BSWDO
- Date Submitted: May 20, 2026 2:30 PM

=== TAB 2: DOCUMENTS ===

DOCUMENT LIST (organized by type):

REQUIRED DOCUMENTS:
1. Valid ID
   - Thumbnail preview
   - File name: senior_citizen_id.pdf
   - Size: 1.2 MB
   - Uploaded: May 20, 2026
   - Status: ✓ Verified
   - Actions: View, Download, Replace

2. Barangay Certificate of Indigency
   - Same format as above

3. Proof of Residency
   - Same format as above

SUPPORTING DOCUMENTS:
4. Medical Certificate
5. Prescription
6. Hospital Bill

Each document card shows:
- Preview/thumbnail
- File details
- Verification status
- Download button
- View in modal button
- Verification checkbox (for validator)

DOCUMENT VERIFICATION ACTIONS:
- "Mark All as Verified" button
- "Request Additional Documents" button (opens form)
- Notes section per document

=== TAB 3: HISTORY ===

TIMELINE VIEW (vertical):

1. Application Submitted
   - Date: May 20, 2026 2:30 PM
   - By: Juan Dela Cruz (BSWDO)
   - Barangay: San Jose
   - Icon: File plus

2. Documents Uploaded
   - Date: May 20, 2026 2:35 PM
   - Files: 6 documents
   - Icon: Upload

3. Validation Started
   - Date: May 20, 2026 3:00 PM
   - By: Juan Dela Cruz
   - Icon: Eye

4. Documents Verified
   - Date: May 20, 2026 3:15 PM
   - Status: All documents complete
   - Icon: Check circle

5. Application Validated
   - Date: May 20, 2026 3:20 PM
   - Status: Ready to forward
   - Icon: Check

6. Forwarded to Sector
   - Date: May 20, 2026 3:25 PM
   - To: Senior Citizen Sector
   - By: Juan Dela Cruz
   - Icon: Send

7. Received by Sector
   - Date: May 20, 2026 3:30 PM
   - Sector: Senior Citizen
   - Icon: Check

(Continue for all status changes)

Each entry shows:
- Timestamp
- Actor (who did the action)
- Description
- Icon (color-coded)
- Expandable details

=== TAB 4: NOTES ===

INTERNAL NOTES SECTION:

Note Entry Form:
- Textarea: "Magdagdag ng tala..."
- "Add Note" button
- Notes are timestamped and signed

Notes List:
1. Latest note (top)
   - Author: Juan Dela Cruz
   - Role: BSWDO
   - Date: May 20, 2026 3:00 PM
   - Content: "Kumpleto ang mga dokumento. Ready to forward."
   - Edit/Delete (if own note)

2. Previous notes below

VALIDATOR CHECKLIST:
- Applicant information verified ☑
- Documents complete ☑
- Eligibility confirmed ☑
- Amount reasonable ☑
- Ready to forward ☑

VALIDATION FORM (if pending):
- Validation Status (radio)
  * Approved - Complete
  * Incomplete - Missing Documents
  * Rejected - Not Eligible
  
- Validator Remarks (required if incomplete/rejected)
- Missing Documents checklist (if incomplete)
- "Save Validation" button

=== FORWARD TO SECTOR MODAL ===

MODAL TITLE: "I-forward ang Aplikasyon sa Sector"

CONTENT:
1. Application Summary
   - ID: APP-BRG-2026-0045
   - Applicant: Juan Dela Cruz
   - Type: Medical Assistance
   - Amount: ₱15,000

2. Target Sector (auto-filled, read-only)
   - Senior Citizen Sector
   - Icon and color badge

3. Forward Notes (optional)
   - Textarea
   - Placeholder: "Mga tala o rekomendasyon para sa sector..."
   - 500 character limit

4. Document Checklist (final check)
   - All required documents attached ☑
   - Documents verified ☑
   - Applicant information complete ☑
   - Validation completed ☑

5. Confirmation
   - Checkbox: "Nakumpirma ko na kumpleto at tama ang lahat ng impormasyon"

ACTIONS:
- "I-cancel" (secondary)
- "I-forward sa Sector" (primary, large, disabled until checkbox checked)

SUCCESS:
- Green checkmark animation
- "Matagumpay na na-forward ang aplikasyon!"
- Tracking number generated
- Options:
  * "View Forwarded Applications"
  * "Back to Applications"
  * "Forward Another"

=== RESIDENTS DATABASE PAGE ===

TITLE: "Database ng mga Residente"
SUBTITLE: "Lahat ng registered residents ng barangay"

HEADER ACTIONS:
- "Mag-register ng Bagong Residente" (primary button)
- "Import from Excel" button
- "Export to Excel" button

SEARCH AND FILTERS:
- Search bar (name, ID, address, mobile)
- Age range slider
- Sex filter (All, Male, Female)
- Civil Status filter
- Sort by: Name, Age, Date Registered

SUMMARY CARDS:
- Total Residents
- Male / Female split
- Average Age
- New This Month

RESIDENTS TABLE:

Columns:
1. Resident ID
   - Format: RES-SJ-2026-XXXX
   
2. Photo
   - Thumbnail or placeholder
   
3. Full Name
   - Last Name, First Name MI
   - Small text: Nickname (if any)
   
4. Age/Sex
   - 66 years old, Male
   
5. Civil Status
   - Married, Single, etc.
   
6. Address
   - Street, Purok
   
7. Contact
   - Mobile number
   
8. Date Registered
   - May 20, 2026
   
9. Status
   - Active (green)
   - Inactive (gray)
   - Deceased (black)
   
10. Actions
    - View
    - Edit
    - More (History, Delete)

PAGINATION:
- 25 residents per page
- Total count
- Page navigation

=== RESIDENT PROFILE PAGE ===

HEADER:
- Profile photo (large) or placeholder
- Full Name (large, bold)
- Resident ID (with copy button)
- QR Code
- Status badge
- Action buttons: Edit, Print, Delete

TAB NAVIGATION:
1. Personal Information
2. Household
3. Application History
4. Documents

=== TAB 1: PERSONAL INFORMATION ===

SECTIONS:

Basic Information:
- Full Name
- Birthdate (Age calculated)
- Sex
- Civil Status
- Nationality (Filipino - default)
- Religion

Contact Details:
- Mobile Number
- Email
- Landline

Current Address:
- Complete address
- Years of residency
- Housing type

Family Information:
- Spouse Name (if married)
- Father's Name
- Mother's Name
- Number of Children

Employment:
- Employment Status
- Occupation
- Employer Name
- Monthly Income

=== TAB 2: HOUSEHOLD ===

Household Members Table:
- Name
- Relationship
- Age
- Occupation
- Income Contribution

Add Household Member button

Household Statistics:
- Total Members
- Total Monthly Income
- Per Capita Income
- Living Condition

=== TAB 3: APPLICATION HISTORY ===

Timeline of all applications by this resident:
- Date
- Application ID
- Type of Assistance
- Sector
- Amount
- Status
- View Details link

Summary:
- Total Applications: 5
- Approved: 3
- Pending: 1
- Rejected: 1
- Total Assistance Received: ₱45,000

=== TAB 4: DOCUMENTS ===

Uploaded Documents:
- Valid ID
- Birth Certificate
- Marriage Certificate (if applicable)
- Proof of Income
- Other documents

Each shows:
- Preview
- Upload date
- File size
- Download option

Upload New Document button

=== REPORTS PAGE ===

TITLE: "Mga Ulat at Statistics"
SUBTITLE: "Barangay-level reports and analytics"

REPORT TYPES (Cards with icons):

1. APPLICATIONS REPORT
   - Icon: File text
   - Description: Summary of all applications
   - Generate button

2. SECTOR DISTRIBUTION
   - Icon: Pie chart
   - Description: Applications by sector
   - Generate button

3. MONTHLY SUMMARY
   - Icon: Calendar
   - Description: Monthly statistics
   - Generate button

4. BENEFICIARY LIST
   - Icon: Users
   - Description: List of beneficiaries
   - Generate button

5. BARANGAY PROFILE
   - Icon: Map pin
   - Description: Demographics and statistics
   - Generate button

6. CUSTOM REPORT
   - Icon: Settings
   - Description: Create custom report
   - Generate button

=== REPORT GENERATION FORM ===

For each report type, show:

1. Report Parameters:
   - Date Range (From - To)
   - Sector (if applicable)
   - Status (if applicable)
   - Other filters

2. Output Format:
   - PDF (radio)
   - Excel (radio)
   - Print (radio)

3. Include Options (checkboxes):
   - Summary Statistics
   - Detailed Breakdown
   - Charts and Graphs
   - Beneficiary Photos
   - QR Codes

4. "Generate Report" button (primary)

REPORT PREVIEW:
- Show preview of report
- Print button
- Download button
- Email button

=== CHARTS AND ANALYTICS DASHBOARD ===

VISUAL ANALYTICS SECTION:

1. Applications Trend (Line Chart)
   - X-axis: Months
   - Y-axis: Number of applications
   - Show: Last 12 months

2. Sector Distribution (Pie Chart)
   - Senior Citizen: 35%
   - PWD: 20%
   - Solo Parent: 18%
   - Women: 12%
   - Youth: 10%
   - ECCD: 5%

3. Status Breakdown (Bar Chart)
   - Pending: 23
   - Validated: 45
   - Forwarded: 78
   - Approved: 56

4. Amount Distribution (Stacked Bar)
   - By sector
   - Requested vs Approved

5. Top Assistance Types (Horizontal Bar)
   - Medical Assistance: 45
   - Educational: 32
   - Livelihood: 28
   - etc.

=== SETTINGS PAGE ===

TITLE: "Mga Setting"

SECTIONS:

1. BARANGAY INFORMATION
   - Barangay Name (read-only)
   - Barangay Code
   - Captain Name
   - Contact Number
   - Email Address
   - Office Hours
   - Edit button

2. USER PROFILE
   - Photo
   - Full Name
   - Position
   - Contact Number
   - Email
   - Change Password button
   - Edit Profile button

3. NOTIFICATION SETTINGS
   - Email Notifications (toggle)
   - SMS Notifications (toggle)
   - Desktop Notifications (toggle)
   - Notification Types (checkboxes):
     * New Applications
     * Status Updates
     * Sector Feedback
     * System Updates

4. DOCUMENT SETTINGS
   - Default Document Requirements (by sector)
   - File Size Limits
   - Accepted Formats
   - Auto-validation Rules

5. SYSTEM PREFERENCES
   - Language (Filipino/English)
   - Date Format
   - Currency Format
   - Time Zone
   - Items per Page

6. BACKUP AND EXPORT
   - Backup Barangay Data
   - Export Residents Database
   - Export Applications
   - Restore from Backup

=== NOTIFICATIONS PANEL ===

NOTIFICATIONS DROPDOWN:

Header: "Mga Abiso"
Mark all as read button

Notification Items:
1. New Application Submitted
   - Icon: File plus (blue)
   - "Bagong aplikasyon mula kay Maria Santos"
   - Time: "5 minutes ago"
   - Unread indicator (blue dot)

2. Application Forwarded
   - Icon: Send (green)
   - "Matagumpay na na-forward ang aplikasyon #APP-SJ-2026-0045"
   - Time: "1 hour ago"

3. Sector Feedback
   - Icon: Message (orange)
   - "May feedback mula sa Senior Citizen Sector"
   - Time: "3 hours ago"

Each notification:
- Clickable (goes to relevant page)
- Mark as read option
- Delete option
- Unread indicator

View All Notifications link

=== MOBILE RESPONSIVE DESIGN ===

ADJUSTMENTS FOR MOBILE/TABLET:

1. Navigation:
   - Hamburger menu for sidebar
   - Bottom navigation bar for main actions
   - Swipe gestures

2. Tables:
   - Horizontal scroll
   - Card view option
   - Simplified columns

3. Forms:
   - Single column layout
   - Larger input fields
   - Touch-friendly buttons
   - Step-by-step wizard for long forms

4. Images:
   - Optimized sizes
   - Lazy loading
   - Mobile camera integration

=== OFFLINE FUNCTIONALITY ===

Features that work offline:
- View previously loaded data
- Draft applications
- Queue actions for sync
- Offline indicator
- Auto-sync when online

=== ACCESSIBILITY FEATURES ===

- Keyboard navigation
- Screen reader support
- High contrast mode
- Text size adjustment
- Focus indicators
- Alt text for images
- ARIA labels

=== SECURITY FEATURES ===

- Auto-logout after inactivity (30 minutes)
- Session management
- Secure file uploads
- Data encryption
- Audit trail
- Role-based access

=== ERROR STATES ===

COMMON ERROR SCENARIOS:

1. Network Error
   - Icon: WiFi off
   - Message: "Walang internet connection. Subukan ulit."
   - Retry button

2. Server Error
   - Icon: Server X
   - Message: "May problema sa server. Kontakin ang IT support."
   - Error code
   - Contact button

3. Form Validation Error
   - Highlight error fields in red
   - Show error messages below fields
   - Scroll to first error
   - Summary of errors at top

4. Upload Error
   - Message: "Hindi na-upload ang file. Siguraduhing hindi lumagpas sa 5MB."
   - Try again button

5. Empty States
   - Icon and illustration
   - Helpful message
   - Action button to add data

=== SUCCESS STATES ===

CONFIRMATION MESSAGES:

1. Application Submitted
   - Green checkmark animation
   - Success message
   - Application ID (large)
   - Next steps
   - Print receipt option

2. Forward Successful
   - Confetti animation
   - "Matagumpay na na-forward!"
   - Tracking info
   - View status option

3. Data Saved
   - Toast notification
   - "Nai-save na ang mga pagbabago"
   - Auto-dismiss after 3 seconds

=== DATA STRUCTURE ===

APPLICATIONS COLLECTION:
```javascript
{
  applicationId: "APP-SJ-2026-0045",
  barangay: "San Jose",
  residentId: "RES-SJ-2026-0123",
  applicantInfo: {
    firstName: "Juan",
    middleName: "Santos",
    lastName: "Dela Cruz",
    suffix: "Jr",
    birthdate: "1960-05-15",
    age: 66,
    sex: "Male",
    civilStatus: "Married",
    mobile: "0917-123-4567",
    email: "juan@email.com",
    address: {
      houseNo: "123",
      street: "Main St",
      purok: "Purok 1",
      barangay: "San Jose",
      municipality: "San Pascual",
      province: "Masbate",
      zipCode: "5400"
    }
  },
  household: {
    members: 4,
    monthlyIncome: 8000,
    sourceOfIncome: "Pension",
    livingCondition: "Own House"
  },
  assistance: {
    sector: "Senior Citizen",
    type: "Medical Assistance",
    requestedAmount: 15000,
    purpose: "Hospital confinement for pneumonia"
  },
  documents: [
    {
      type: "Valid ID",
      fileName: "senior_citizen_id.pdf",
      fileUrl: "...",
      uploadDate: "2026-05-20T14:30:00",
      verified: true
    }
  ],
  status: "Forwarded",
  submittedBy: "Juan Dela Cruz",
  submittedAt: "2026-05-20T14:30:00",
  validatedAt: "2026-05-20T15:20:00",
  forwardedAt: "2026-05-20T15:25:00",
  forwardedTo: "Senior Citizen Sector"
}
```

RESIDENTS COLLECTION:
```javascript
{
  residentId: "RES-SJ-2026-0123",
  barangay: "San Jose",
  personalInfo: {
    firstName: "Juan",
    middleName: "Santos",
    lastName: "Dela Cruz",
    suffix: "Jr",
    birthdate: "1960-05-15",
    sex: "Male",
    civilStatus: "Married",
    nationality: "Filipino",
    religion: "Roman Catholic"
  },
  contact: {
    mobile: "0917-123-4567",
    email: "juan@email.com",
    landline: "055-123-4567"
  },
  address: { /* same as above */ },
  household: {
    members: [
      {
        name: "Maria Dela Cruz",
        relationship: "Spouse",
        age: 64,
        occupation: "Housewife"
      }
    ],
    totalIncome: 8000
  },
  applicationHistory: ["APP-SJ-2026-0045"],
  registeredAt: "2025-01-15T10:00:00",
  status: "Active"
}
```

=== ADDITIONAL FEATURES ===

1. PRINT TEMPLATES
   - Application Form
   - Receipt
   - Barangay Certificate
   - Endorsement Letter

2. QR CODE INTEGRATION
   - Generate QR per application
   - Scan for quick lookup
   - Track forwarding

3. SMS INTEGRATION
   - Send status updates
   - Appointment reminders
   - Document requirements

4. EMAIL TEMPLATES
   - Confirmation emails
   - Status updates
   - Reports

5. SEARCH FUNCTIONALITY
   - Global search
   - Advanced filters
   - Recent searches
   - Search suggestions

Create this complete application with all pages, components, functions, and features described above. Use modern React with TypeScript, Tailwind CSS for styling, and ensure mobile responsiveness. Include all error states, loading states, and success animations. Make it production-ready with proper validation, security, and accessibility features.
```

---

## 📝 PAANO GAMITIN ANG PROMPT:

1. **Copy ang buong prompt** mula sa triple backticks (```) hanggang dulo
2. **Buksan ang Figma Make** sa ibang browser tab/site
3. **Paste ang prompt** sa Figma Make
4. **Click "Generate"**
5. **Hintayin** ang Figma na gumawa ng complete app

---

## ✅ KASAMA SA PROMPT:

- ✅ Complete app description
- ✅ All 23 barangays ng San Pascual, Masbate
- ✅ Login with barangay selection
- ✅ Dashboard with statistics
- ✅ Walk-in registration form (complete)
- ✅ Applications management
- ✅ Residents database
- ✅ Reports and analytics
- ✅ Document upload and validation
- ✅ Forward to sector functionality
- ✅ Settings page
- ✅ Mobile responsive design
- ✅ All functions and features
- ✅ Data structure
- ✅ Error and success states
- ✅ Filipino/Tagalog content

---

**READY TO USE SA FIGMA MAKE!** 🎨
