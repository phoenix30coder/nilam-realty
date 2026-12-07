# Real Estate Brokerage Platform

## Business Requirements Document and Project Documentation Pack

**Version:** 1.2\
**Status:** Finalized business baseline\
**Business model:** Real estate brokerage\
**Initial geography:** Tamil Nadu and Karnataka, India\
**Initial platform:** Responsive website with public portal and internal
administration/CRM\
**Future platform:** Android and iOS applications\
**Currency:** INR (₹)\
**Languages:** English and Tamil

------------------------------------------------------------------------

# Document control

  -----------------------------------------------------------------------
  Item                                Value
  ----------------------------------- -----------------------------------
  Document title                      Real Estate Brokerage Platform --
                                      BRD and Documentation Pack

  Version                             1.2

  Status                              Finalized business requirements
                                      baseline

  Prepared for                        Real estate brokerage business

  Intended readers                    Business owner, product manager,
                                      designers, developers, QA,
                                      operations, sales and finance teams

  Geography                           Tamil Nadu and Karnataka

  Business model                      Brokerage

  Primary customer segments           Buyers and investors

  Inventory model                     Mixed: company-owned and
                                      third-party, including
                                      builder/partner inventory

  Operating model                     Branch-based

  Public website languages            English and Tamil
  -----------------------------------------------------------------------

## Revision history

  -----------------------------------------------------------------------
  Version                             Description
  ----------------------------------- -----------------------------------
  1.0                                 Initial brokerage BRD

  1.1                                 Confirmed commission, inventory,
                                      branch, customer access, approval
                                      and language decisions

  1.2                                 Added online site-visit booking,
                                      map navigation and consolidated
                                      supporting project documentation
  -----------------------------------------------------------------------

## Confirmed business decisions

  -----------------------------------------------------------------------
  Area                                Confirmed decision
  ----------------------------------- -----------------------------------
  Commission                          Buyer and seller can both pay
                                      commission where separately agreed

  Inventory                           Mixed company-owned and third-party
                                      inventory

  Branch structure                    Branch-based operations with Branch
                                      Managers

  Customer access                     Customers can browse and submit
                                      enquiries without mandatory
                                      registration

  Property approval                   Branch Manager approval

  Languages                           English and Tamil

  Site visits                         Customers can request/book visits
                                      online; company confirms
                                      availability

  Navigation                          Property map and directions through
                                      supported map applications

  Geography                           Tamil Nadu and Karnataka

  Property categories                 Apartments, plots/land,
                                      villas/houses, commercial, rental
                                      and agricultural land

  Initial platform                    Website only; responsive on mobile
                                      browsers

  Future                              Native mobile applications may be
                                      considered later
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 1. Executive summary

The proposed solution is a technology-enabled real estate brokerage
platform serving buyers and investors in Tamil Nadu and Karnataka. It
combines a public property discovery website with internal systems for
property acquisition, listing approval, customer relationship management
(CRM), branch operations, site-visit scheduling, deal management,
commission tracking, finance and reporting.

The company will source inventory from its own holdings, individual
property owners, builders/developers and authorized partners. Listings
will be assigned to a responsible branch and reviewed by that branch's
manager before publication.

Customers will be able to search and view properties, submit enquiries
without registering, request site visits, see property locations and
open navigation directions. The internal sales team will handle the
enquiry through follow-up, property recommendation, site visit,
negotiation and transaction closure.

The platform is intended to support the complete brokerage operating
lifecycle, rather than functioning only as a public listing portal.

## 1.1 Business vision

Build a trusted, multi-branch regional brokerage business with
centralized management, locally accountable sales teams, accurate
property inventory, responsive customer service and transparent
commission operations.

## 1.2 Business objectives

  -----------------------------------------------------------------------
  ID                      Objective               Expected outcome
  ----------------------- ----------------------- -----------------------
  BO-01                   Establish a digital     Generate qualified
                          property presence       enquiries online

  BO-02                   Centralize property     Maintain accurate,
                          inventory               current listings

  BO-03                   Improve property        Standardize owner and
                          acquisition             builder onboarding

  BO-04                   Improve lead conversion Track every enquiry and
                                                  follow-up

  BO-05                   Improve customer        Enable easy discovery,
                          experience              enquiries and visit
                                                  booking

  BO-06                   Reduce visit            Centralize appointment
                          coordination effort     scheduling

  BO-07                   Improve deal visibility Track negotiations and
                                                  transactions

  BO-08                   Track brokerage revenue Manage buyer and seller
                                                  commission separately

  BO-09                   Support branch          Operate multiple
                          expansion               branches across both
                                                  states

  BO-10                   Improve management      Provide branch-wise and
                          visibility              organization-wide
                                                  reports

  BO-11                   Build customer trust    Improve listing
                                                  accuracy, authorization
                                                  and document controls

  BO-12                   Support future growth   Use modular, scalable
                                                  systems
  -----------------------------------------------------------------------

## 1.3 Business success measures

The company should establish baseline and target values after operating
data becomes available. Initial KPIs include: - New properties onboarded
per branch. - Active approved property inventory. - New enquiries by
source and location. - Lead response time. - Qualified lead
percentage. - Site visits requested, confirmed and completed. -
Site-visit-to-deal conversion. - Closed transactions and transaction
value. - Brokerage earned, invoiced, collected and outstanding. -
Employee and branch productivity. - Listing accuracy and stale-listing
rate.

------------------------------------------------------------------------

# 2. Scope

## 2.1 In scope -- initial release

1.  Public-facing responsive website.
2.  English and Tamil user interface and property content support.
3.  Property search, filtering and details pages.
4.  Property categories and sale/rent transaction types.
5.  Mixed inventory management.
6.  Owner, builder and partner records.
7.  Property document and media management.
8.  Branch and employee management.
9.  Branch Manager property approval.
10. Guest customer enquiries without mandatory registration.
11. CRM customer and lead management.
12. Branch-based lead routing and assignment.
13. Sales follow-up and activity history.
14. Property matching and recommendations using filters.
15. Online site-visit requests and appointment management.
16. Employee availability and appointment conflict checks.
17. Property map display and external map navigation.
18. Negotiation and deal tracking.
19. Buyer and seller commission tracking.
20. Invoice, receipt and collection records.
21. Notifications.
22. Role-based and branch-based access control.
23. Management dashboards and reports.
24. Audit logging and operational configuration.

## 2.2 Out of scope -- initial release

-   Native Android and iOS applications.
-   Customer account portal or mandatory customer login.
-   Online property purchase or escrow.
-   Automated legal title certification or legal opinions.
-   Automated bank loan underwriting or loan approval.
-   Full property/facility management.
-   Automated rent collection and tenant management.
-   AI-based property valuation.
-   Third-party broker marketplace.
-   Automated e-signature unless separately approved.
-   In-app turn-by-turn navigation; navigation will open a supported
    external map application.
-   Guaranteed investment-return or appreciation predictions.

These items may be assessed for later releases.

## 2.3 Assumptions

-   The business will obtain appropriate authority to market each
    third-party listing.
-   Each branch will have a designated manager.
-   Employees will use the internal system to record material customer
    interactions.
-   Property availability and pricing will be maintained by authorized
    employees.
-   Online site-visit submissions are requests until confirmed by the
    company.
-   The company will obtain legal, tax and regulatory advice for its
    operations.
-   Map coordinates and public address precision will be controlled
    according to property-owner authorization and safety/privacy needs.

## 2.4 Dependencies

-   Hosting, domain and deployment environment.
-   Map provider account, API key and billing configuration where
    required.
-   Email and/or SMS provider.
-   WhatsApp Business provider if enabled.
-   Secure object storage for photos, videos and documents.
-   Business-approved privacy notice, terms and commission agreements.
-   RERA and other regulatory applicability review.
-   Accurate branch, city, locality and property master data.

------------------------------------------------------------------------

# 3. Stakeholders and user roles

  -----------------------------------------------------------------------
  Stakeholder / role                  Main responsibilities
  ----------------------------------- -----------------------------------
  Business Owner                      Strategy, commercial policy,
                                      overall performance

  Super Admin                         Organization-wide configuration,
                                      users, branches and oversight

  Regional Manager                    Oversight of assigned regions,
                                      where this role is used

  Branch Manager                      Branch operations, property
                                      approvals, lead assignment and
                                      reports

  Property Acquisition Executive      Owner sourcing, property onboarding
                                      and listing updates

  Verification Executive              Document collection and
                                      verification coordination

  Sales Executive                     Customer contact, qualification,
                                      recommendations, visits and
                                      negotiation

  Marketing Executive                 Campaigns, content and lead source
                                      tracking

  Finance Executive                   Commission, invoices, receipts and
                                      collections

  Buyer                               Searches for properties and submits
                                      enquiries

  Investor                            Searches for investment
                                      opportunities and submits enquiries

  Property Owner                      Provides property information and
                                      authorizes marketing

  Builder / Developer                 Supplies project or inventory
                                      information
  -----------------------------------------------------------------------

## 3.1 Role and permission principles

-   Apply role-based access control (RBAC).
-   Apply branch scope to operational records.
-   Super Admin has organization-wide access.
-   Branch Manager can access authorized records for their branch.
-   Sales Executive normally accesses assigned leads and permitted
    property/customer information.
-   Acquisition Executive can create and maintain property records
    within their permissions.
-   Verification users can review documents but cannot issue legal
    certification unless separately qualified and authorized.
-   Finance users can access financial records required for their work,
    not unrestricted identity documents.
-   Sensitive actions must be audited.
-   Cross-branch transfers and access must be explicitly authorized and
    logged.

## 3.2 High-level permission matrix

  ----------------------------------------------------------------------------------------------------------
  Operation        Sales Executive        Acquisition   Verification Branch Manager     Finance  Super Admin
                                            Executive                                           
  ------------- ------------------ ------------------ -------------- -------------- ----------- ------------
  View assigned                Yes            Limited             No            Yes     Limited          Yes
  leads                                                                                         

  View all                      No                 No             No            Yes     Limited          Yes
  branch leads                                                                                  

  Create lead                  Yes                Yes             No            Yes          No          Yes

  Create                   Limited                Yes             No            Yes          No          Yes
  property                                                                                      

  Edit property   Assigned/allowed   Assigned/allowed   Verification            Yes          No          Yes
                                                         fields only                            

  Review                   Limited             Upload            Yes            Yes     Limited          Yes
  documents                                                                                     

  Approve                       No                 No             No            Yes          No   Authorized
  property                                                                                          override

  Assign leads                  No                 No             No            Yes          No          Yes

  Manage visit            Assigned            Limited             No            Yes          No          Yes
  bookings                                                                                      

  Update deal             Assigned                 No             No            Yes   Financial          Yes
                                                                                    fields only 

  Manage                        No                 No             No   View/limited         Yes          Yes
  commission                                                                                    
  collections                                                                                   

  View branch      Own performance    Own performance   Verification            Yes     Finance          Yes
  reports                                                    reports                    reports 

  View all                      No                 No             No  No by default       No by          Yes
  branches                                                                              default 
  ----------------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

# 4. Property categories and data requirements

## 4.1 Supported property categories

1.  Apartments.
2.  Plots / land.
3.  Villas / houses.
4.  Commercial properties.
5.  Rental properties.
6.  Agricultural land.

The system must distinguish property category from transaction type.
Transaction type should include Sale and Rent/Lease as applicable. A
property may have category-specific fields.

## 4.2 Property search filters

-   State.
-   District.
-   City/town.
-   Locality/area.
-   Property category.
-   Transaction type.
-   Minimum and maximum budget.
-   Property area.
-   Unit of measurement.
-   Bedrooms and bathrooms where applicable.
-   Furnishing status where applicable.
-   Amenities.
-   Availability.
-   Project/builder where applicable.
-   Map area or locality where supported.

## 4.3 Common property information

  -----------------------------------------------------------------------
  Field                               Description
  ----------------------------------- -----------------------------------
  Property ID                         Unique system-generated identifier

  Listing title                       Public-facing title

  Description                         Property description

  Category                            Apartment, plot, villa, commercial,
                                      rental, agricultural

  Transaction type                    Sale / Rent / Lease

  Inventory source                    Company / third-party owner /
                                      builder / partner

  Owner/source                        Linked owner or source record

  Branch                              Responsible branch

  Acquisition executive               Responsible employee

  Asking price                        Advertised price

  Negotiable                          Yes / No

  Price unit                          Total / per sq. ft. / per cent /
                                      other

  Area                                Numeric area

  Area unit                           sq. ft., sq. m., cent, acre,
                                      ground, etc.

  Address                             Address held internally

  Public location                     Address or approximate location
                                      shown publicly

  Latitude / longitude                Coordinates for map display and
                                      navigation

  Photos/videos                       Property media

  Documents                           Supporting property documents

  Amenities/features                  Applicable property features

  Brokerage terms                     Agreed terms and payer(s)

  Approval status                     Draft / Pending / Approved /
                                      Rejected

  Listing status                      Active / Reserved / Sold / Rented /
                                      Withdrawn / Expired
  -----------------------------------------------------------------------

## 4.4 Category-specific information

  -----------------------------------------------------------------------
  Category                            Additional fields
  ----------------------------------- -----------------------------------
  Apartment                           BHK, floor, total floors, carpet
                                      area, built-up area, super built-up
                                      area, furnishing, parking,
                                      possession

  Plot / land                         Plot dimensions, survey number,
                                      plot number, frontage, road width,
                                      layout details, land-use
                                      information

  Villa / house                       Bedrooms, bathrooms, floors,
                                      built-up area, plot area, age,
                                      parking, construction details

  Commercial                          Commercial use, floor, frontage,
                                      built-up area, power, parking,
                                      lease/sale terms

  Rental                              Monthly rent, deposit, maintenance,
                                      furnishing, preferred tenant
                                      criteria, availability date

  Agricultural                        Survey number, extent, land
                                      classification, water source,
                                      access road, electricity and other
                                      relevant records
  -----------------------------------------------------------------------

## 4.5 Measurement rules

-   Store numeric area and a normalized unit.
-   Display commonly used units in the relevant market.
-   Do not silently convert or round legal land extents.
-   Support sq. ft., sq. m., cent, acre and ground at minimum.
-   Store the original entered value and unit where conversion is
    performed.
-   Define and test conversion rules centrally.

------------------------------------------------------------------------

# 5. Functional requirements

Priority definitions: - **Must:** Required for initial release. -
**Should:** Important but can be delivered after core MVP if
necessary. - **Could:** Optional enhancement.

## 5.1 Public website and property discovery

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  WEB-001                 Display property        Must
                          categories on the       
                          homepage                

  WEB-002                 Search by state,        Must
                          district, city and      
                          locality                

  WEB-003                 Filter by property      Must
                          category                

  WEB-004                 Filter by sale/rent     Must
                          transaction type        

  WEB-005                 Filter by minimum and   Must
                          maximum price           

  WEB-006                 Filter by property size Must
                          and category-specific   
                          fields                  

  WEB-007                 Display property photos Must

  WEB-008                 Display property        Must
                          descriptions and        
                          features                

  WEB-009                 Display public property Must
                          location on a map       

  WEB-010                 Provide external map    Must
                          directions              

  WEB-011                 Provide an enquiry form Must
                          without mandatory login 

  WEB-012                 Provide a site-visit    Must
                          booking request option  

  WEB-013                 Provide telephone and   Should
                          WhatsApp contact        
                          options                 

  WEB-014                 Support English and     Must
                          Tamil                   

  WEB-015                 Display similar         Should
                          properties              

  WEB-016                 Provide SEO-friendly    Must
                          property URLs and       
                          metadata                

  WEB-017                 Provide callback        Should
                          request option          

  WEB-018                 Allow property sharing  Should
                          through standard share  
                          links                   

  WEB-019                 Display listing         Must
                          availability/status     
                          accurately              

  WEB-020                 Provide privacy notice  Must
                          and terms links         
  -----------------------------------------------------------------------

## 5.2 Property management

  ID         Requirement                                        Priority
  ---------- -------------------------------------------------- ----------
  PROP-001   Create a unique property ID                        Must
  PROP-002   Create and edit property drafts                    Must
  PROP-003   Record inventory source                            Must
  PROP-004   Link property to owner/builder/partner             Must
  PROP-005   Assign property to a branch                        Must
  PROP-006   Assign acquisition executive                       Must
  PROP-007   Record category-specific property data             Must
  PROP-008   Upload photos, videos and floor plans              Must
  PROP-009   Upload and categorize documents                    Must
  PROP-010   Record asking price and negotiability              Must
  PROP-011   Record property area and units                     Must
  PROP-012   Record coordinates and public location precision   Must
  PROP-013   Submit listing for manager approval                Must
  PROP-014   Approve or reject listing with notes               Must
  PROP-015   Publish only approved listings                     Must
  PROP-016   Suspend, withdraw and expire listings              Must
  PROP-017   Track listing status history                       Must
  PROP-018   Detect likely duplicate properties                 Should
  PROP-019   Maintain listing update/expiry reminders           Should
  PROP-020   Track property enquiry and visit history           Must

## 5.3 Owner, builder and partner management

-   Register individual owners, companies, builders and partners.
-   Store name, contact details and preferred communication language.
-   Support multiple properties per owner/source.
-   Record ownership/source relationship.
-   Record authority to market and brokerage agreement.
-   Store agreement date, validity and applicable terms.
-   Track owner asking price and price revisions.
-   Maintain communication history.
-   Record source-specific notes.
-   Restrict identity and document access to authorized roles.
-   Track whether the source is active, inactive or blocked.

## 5.4 Property approval and verification

-   Property creator submits a listing for review.
-   Branch Manager receives a pending approval task.
-   Manager reviews required fields, source authorization and
    verification status.
-   Manager approves or rejects with comments.
-   Rejected listing can be corrected and resubmitted.
-   Approved listing can be published.
-   Material changes after approval may require reapproval based on
    configurable rules.
-   Record approver, timestamp, decision and comments.
-   Document verification status must be distinct from legal title
    certification.
-   Super Admin override must require permission and audit record.

Property approval lifecycle:

`Draft → Submitted → Under Review → Approved → Published`

Alternative outcomes: `Rejected`, `Withdrawn`, `Expired`, `Suspended`.

## 5.5 Customer and CRM management

Customer records may be created when a guest submits an enquiry. A
customer account is not required.

Customer information: - Full name. - Mobile number. - Email (optional
unless required for a particular communication). - Preferred language. -
Preferred contact method. - Customer type: Buyer / Investor / Tenant
where relevant. - Preferred state, city and locality. - Preferred
property categories. - Budget range. - Area/size preferences. - Purchase
or rental purpose. - Expected purchase/rental timeline. - Notes and
communication history. - Consent and communication preferences.

CRM capabilities: - Create customer/contact records. - Link multiple
enquiries to a customer. - Link customers to properties and leads. -
Maintain interaction history. - Record call, email, meeting and WhatsApp
activity manually or through integration. - Identify duplicate customer
records. - Track customer preferences. - Restrict access according to
branch and role. - Retain history when a lead is reassigned.

## 5.6 Lead management

Lead sources: - Website homepage enquiry. - Property detail enquiry. -
Site-visit booking. - Telephone call. - WhatsApp. - Walk-in. - Google
advertisement. - Social media. - Referral. - Builder/partner referral. -
Existing customer. - Other configured sources.

Lead requirements: - Automatically create a lead from supported website
forms. - Generate a unique lead ID. - Capture source, campaign and
property reference where available. - Assign a responsible branch. -
Assign an employee automatically or manually. - Support reassignment and
branch transfer. - Record priority and expected response time. - Create
follow-up tasks and reminders. - Record calls, notes and outcomes. -
Track lost reason. - Detect duplicate enquiries. - Retain activity and
assignment history. - Provide branch and employee lead reports.

Lead lifecycle:

`New → Assigned → Contacted → Qualified → Property Recommended → Site Visit Scheduled → Negotiation → Won`

Alternative outcomes: `Lost`, `Duplicate`, `Invalid`, `Not Interested`,
`Follow-up Later`.

A lead may re-enter an active follow-up state where appropriate. The
state model must be implemented as controlled transitions, not
unrestricted text entry.

## 5.7 Branch management

-   Create and update branches.
-   Assign state, district, city and address.
-   Assign Branch Manager.
-   Assign employees to one or more authorized branches.
-   Define branch working days and operating hours.
-   Configure branch contact details.
-   Define branch service areas.
-   Route property records and leads to branches.
-   Support authorized cross-branch transfer.
-   Track branch-specific inventory, leads, visits, deals and revenue.
-   Provide consolidated organization-wide reports.

## 5.8 Sales team management

-   Create and manage employee profiles.
-   Assign roles and branches.
-   Activate/deactivate employee accounts.
-   Assign leads and properties.
-   Record sales activities.
-   Track follow-ups and overdue tasks.
-   Track site visits and outcomes.
-   Track negotiations and deal closures.
-   View individual and team performance.
-   Reassign work when employees are unavailable or leave.
-   Maintain audit history of assignments.

## 5.9 Property matching and recommendations

The system should identify listings matching customer requirements
using: - Property category. - Transaction type. - State/city/locality. -
Budget range. - Area. - Bedrooms/bathrooms where applicable. -
Amenities. - Availability. - Other configured criteria.

Sales executives can shortlist and share suitable properties with
customers. Initial matching may use deterministic filters. AI-based
recommendations are not required for MVP.

## 5.10 Site-visit booking

Customer-facing requirements: - Display a Book a Visit action on
eligible property pages. - Allow a customer to submit a visit request
without account registration. - Capture name and mobile number. -
Capture email optionally. - Select preferred date and available time
slot. - Select physical visit or virtual tour if supported. - Capture
optional notes and preferred language. - Show booking terms and privacy
notice. - Provide a request acknowledgement.

Internal requirements: - Create a visit record linked to customer, lead
and property. - Route booking to the responsible branch. - Assign an
employee. - Configure working days, time slots and capacity. - Check
employee availability and conflicting appointments. - Allow
confirmation, rejection, rescheduling and cancellation. - Send customer
and employee notifications. - Record visit attendance and outcome. -
Record feedback and next follow-up. - Support employee-created bookings
and walk-in visits. - Retain booking history.

Visit statuses: `Requested`, `Pending Confirmation`, `Confirmed`,
`Completed`, `Rescheduled`, `Cancelled`, `Rejected`, `No-show`.

Business rules: - A booking request is not confirmed until accepted. -
Only active, approved and visit-eligible properties may accept new
requests. - A confirmed booking must not conflict with the assigned
employee's schedule. - Cancellation and rescheduling must be audited. -
Customers must be informed when a requested slot is unavailable. - The
system should support configurable buffers between visits. - Time zones
should be stored consistently; initial operating time zone is India
Standard Time (IST).

## 5.11 Map display and navigation

-   Store latitude and longitude for each property where available.
-   Display a map marker on the property details page.
-   Display a public address or approximate location based on disclosure
    rules.
-   Provide a Get Directions action.
-   Open Google Maps or another configured map provider.
-   Support customer-selected starting point.
-   Support mobile and desktop browsers.
-   Allow authorized employees to correct coordinates.
-   Validate coordinates are within plausible geographic bounds.
-   Support nearby landmarks as optional data.
-   Store map provider configuration centrally.
-   Avoid exposing exact location where owner authorization or safety
    policy requires approximate location.
-   For confirmed visits, provide exact directions only when authorized.

Navigation is external; the website does not promise live turn-by-turn
navigation inside the platform.

## 5.12 Negotiation and deal management

-   Create a deal linked to customer/buyer, seller/owner and property.
-   Support more than one interested customer without creating
    conflicting completed transactions.
-   Record asking price, buyer offer, counteroffers and negotiated
    price.
-   Record offer date, validity and status.
-   Record token/advance details where applicable.
-   Record agreement status.
-   Record expected and actual completion/registration dates.
-   Record transaction value.
-   Record responsible branch and sales employee.
-   Record deal documents and notes.
-   Record failed deal reason.
-   Prevent invalid property status transitions.
-   Track full deal audit history.

Suggested deal lifecycle:

`Interested → Offer Submitted → Negotiation → Price Agreed → Agreement Initiated → Registration Pending → Successfully Closed`

Alternative outcomes: `On Hold`, `Lost`, `Cancelled`.

## 5.13 Commission and finance management

Supported commission arrangements: - Buyer-paid percentage commission. -
Seller-paid percentage commission. - Buyer-paid fixed fee. - Seller-paid
fixed fee. - Both parties pay separately where agreed. -
Builder/developer referral commission where agreed. - Rental brokerage
based on fixed fee or agreed rent multiple. - Other negotiated
arrangements configured by authorized administrators.

Requirements: - Configure commission terms per transaction and paying
party. - Record agreement/acceptance evidence. - Calculate expected
commission. - Keep buyer and seller obligations separate. - Support
fixed and percentage calculations. - Support partial payments. - Track
invoice, receipt and outstanding balance. - Record due date and payment
date. - Record payment mode and reference. - Track refunds, reversals
and adjustments with authorization. - Support employee/partner
commission sharing if the business adopts it. - Produce branch-wise and
company-wide collection reports. - Maintain financial audit records.

Illustrative example:

  Item                               Amount
  ---------------------------- ------------
  Property transaction value     ₹80,00,000
  Buyer commission rate                  1%
  Buyer commission                  ₹80,000
  Seller commission rate                 1%
  Seller commission                 ₹80,000
  Total expected brokerage        ₹1,60,000

This is an example only. The system must not assume that both parties
always pay. The applicable payer, rate, amount, tax treatment and due
date must come from the agreed transaction terms.

## 5.14 Document management

Document categories may include: - Owner identity documents. - Ownership
records. - Sale deeds. - Encumbrance certificates. - Patta/Chitta or
applicable land records. - Survey records. - Approved layouts and
planning permissions. - Building approvals. - RERA/project registration
records where applicable. - Brokerage/marketing authorization
agreements. - Sale agreements. - Payment receipts. - Other transaction
records.

Requirements: - Upload and categorize files. - Link documents to
property, owner, customer or deal. - Restrict document access. - Record
uploader and upload time. - Maintain versions. - Record review status
and reviewer comments. - Record verification date and reviewer. - Track
expiry dates where applicable. - Maintain access and modification
logs. - Support secure download for authorized users. - Validate file
type, size and malware scanning where available. - Avoid placing
sensitive documents in public website storage.

Statuses: `Not Submitted`, `Pending Review`,
`Verified for stated purpose`, `Rejected`, `Expired`.

A platform status of Verified is an operational review status, not a
substitute for a legal opinion or title certificate.

## 5.15 Notifications and communication

Channels: - Email. - SMS. - WhatsApp Business integration, if enabled. -
In-application/admin dashboard notifications.

Events: - New enquiry. - Lead assigned or reassigned. - Follow-up due or
overdue. - Site visit requested. - Site visit confirmed, rejected,
rescheduled or cancelled. - Visit reminder. - Property approved or
rejected. - Offer/counteroffer update. - Deal status update. -
Commission invoice or payment update.

Requirements: - Use approved templates. - Support English and Tamil
customer messages. - Respect consent and communication preferences. -
Record delivery status where provider supports it. - Avoid sending
sensitive document contents in notifications. - Provide retry and
failure handling. - Allow administrators to configure templates.

## 5.16 Administration and configuration

Super Admin capabilities: - Manage organization settings. - Manage
branches and service areas. - Manage employees, roles and permissions. -
Configure property categories and fields. - Configure amenities and
features. - Configure states, districts, cities and localities. -
Configure lead sources and statuses. - Configure commission rules and
templates. - Configure appointment slots and working hours. - Configure
notification templates. - Configure map provider settings. - Configure
languages and translations. - View audit logs. - View organization-wide
dashboards. - Configure data retention and operational policies.

------------------------------------------------------------------------

# 6. Business workflows

## 6.1 Property acquisition to publication

1.  Acquisition Executive identifies owner, builder or partner.
2.  Establish inventory source and ownership relationship.
3.  Obtain permission/authority to market the property.
4.  Collect property details, price, media and documents.
5.  Record location and coordinates.
6.  Record brokerage terms.
7.  Assign property to a branch.
8.  Submit property for verification/manager review.
9.  Verification process records findings and outstanding items.
10. Branch Manager approves or rejects.
11. Approved listing is published.
12. Listing is monitored for availability and expiry.
13. When sold, rented, withdrawn or unavailable, listing status is
    updated.

## 6.2 Website enquiry to deal closure

1.  Customer searches property.
2.  Customer views property details.
3.  Customer submits an enquiry without registration.
4.  System validates and records enquiry.
5.  System creates or links customer and lead.
6.  System routes lead to responsible branch.
7.  Branch Manager or configured rules assign employee.
8.  Employee contacts customer.
9.  Employee qualifies budget, location and requirements.
10. Employee recommends matching properties.
11. Customer requests a site visit.
12. Employee/branch confirms visit.
13. Customer receives details and directions.
14. Visit is completed and feedback recorded.
15. Negotiation and offers are recorded.
16. Deal is created and tracked.
17. Agreements and registration are coordinated.
18. Deal is closed when closure criteria are satisfied.
19. Buyer/seller commission records are generated as agreed.
20. Finance records invoices and collections.
21. Property availability and listing status are updated.

## 6.3 Rental workflow

1.  Owner/authorized source submits rental property.
2.  Acquisition Executive captures rent, deposit, terms and
    availability.
3.  Branch Manager approves listing.
4.  Listing is published.
5.  Tenant submits enquiry.
6.  Lead is assigned and qualified.
7.  Site visit is requested and confirmed.
8.  Rent, deposit and terms are negotiated.
9.  Rental agreement is coordinated.
10. Brokerage is recorded and collected according to agreement.
11. Property is marked rented/unavailable.

## 6.4 Investor workflow

1.  Investor submits requirements and budget.
2.  Sales Executive records location, property type and investment
    purpose.
3.  Matching properties are identified.
4.  Relevant property details and available factual information are
    shared.
5.  Site visits are arranged.
6.  Negotiation is recorded.
7.  Transaction and brokerage are managed.
8.  Any investment analysis must distinguish verified facts from
    estimates and must not guarantee returns.

## 6.5 Site-visit booking workflow

1.  Customer selects Book a Visit on an eligible property.
2.  System displays available dates and slots.
3.  Customer submits contact details and preferred slot.
4.  System creates a Requested visit record and linked lead if
    necessary.
5.  System routes request to responsible branch.
6.  Employee availability and slot are checked.
7.  Employee or authorized workflow confirms/rejects/proposes another
    slot.
8.  Customer receives notification.
9.  Reminder is sent according to configuration.
10. Customer opens external map directions.
11. Employee records attendance, outcome and next action.

## 6.6 Commission collection workflow

1.  Deal reaches the agreed commission-triggering stage.
2.  Authorized user checks the signed/agreed terms.
3.  System calculates buyer-side obligation.
4.  System calculates seller-side obligation, if applicable.
5.  Separate payer records/invoices are created.
6.  Finance records full or partial payment.
7.  Outstanding balances are updated.
8.  Adjustments/refunds require authorized approval.
9.  Revenue and collection reports are updated.

------------------------------------------------------------------------

# 7. Business rules

  -----------------------------------------------------------------------
  ID                                  Rule
  ----------------------------------- -----------------------------------
  BR-001                              Every property must have a unique
                                      ID.

  BR-002                              Every property must identify its
                                      inventory source.

  BR-003                              Every property must be assigned to
                                      a responsible branch.

  BR-004                              Every third-party listing must have
                                      recorded marketing authorization
                                      before publication.

  BR-005                              Only approved listings may be
                                      published.

  BR-006                              Branch Manager is the standard
                                      property approver.

  BR-007                              Super Admin override must be
                                      permission-controlled and audited.

  BR-008                              Every lead must record its source.

  BR-009                              Every active lead must have a
                                      responsible branch and
                                      owner/assignee according to
                                      assignment policy.

  BR-010                              Customers may submit enquiries
                                      without registering.

  BR-011                              Duplicate enquiries should be
                                      linked or flagged without losing
                                      history.

  BR-012                              Every site visit must link to a
                                      property and customer/lead.

  BR-013                              A visit request is not a confirmed
                                      booking until accepted.

  BR-014                              Confirmed visits must not conflict
                                      with the assigned employee's
                                      availability.

  BR-015                              Only eligible active properties can
                                      accept new visit requests.

  BR-016                              Property navigation must use
                                      validated coordinates or an
                                      approved location reference.

  BR-017                              Public location precision must
                                      respect owner authorization and
                                      safety rules.

  BR-018                              Every deal must identify the
                                      property and relevant parties.

  BR-019                              A property cannot be marked
                                      sold/rented without an appropriate
                                      transaction/status record.

  BR-020                              Buyer and seller commission terms
                                      must be separately recorded when
                                      both pay.

  BR-021                              No commission is assumed due
                                      without the applicable
                                      agreement/terms.

  BR-022                              Partial commission payments must be
                                      supported.

  BR-023                              Lost leads must have a reason where
                                      configured as mandatory.

  BR-024                              Sensitive documents are accessible
                                      only to authorized roles.

  BR-025                              Important actions must be recorded
                                      in audit logs.

  BR-026                              Property availability must be
                                      updated promptly after transaction
                                      or withdrawal.

  BR-027                              Public listings must not display
                                      confidential owner information.

  BR-028                              Website must support English and
                                      Tamil.

  BR-029                              Customer communications must
                                      respect applicable consent and
                                      preferences.

  BR-030                              Cross-branch transfer must preserve
                                      assignment and activity history.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 8. Non-functional requirements

  --------------------------------------------------------------------------------------
  ID                      Area                    Requirement / target
  ----------------------- ----------------------- --------------------------------------
  NFR-001                 Performance             Standard pages should load within 3
                                                  seconds under normal expected load

  NFR-002                 Availability            Target 99.5% monthly availability,
                                                  excluding agreed maintenance

  NFR-003                 Transport security      HTTPS for all application traffic

  NFR-004                 Authentication          Secure authentication and password
                                                  hashing

  NFR-005                 Authorization           Role-based and branch-based
                                                  authorization

  NFR-006                 Scalability             Support additional branches, cities
                                                  and growing inventory

  NFR-007                 Database                Reliable relational database with
                                                  integrity constraints

  NFR-008                 Backup                  Automated backups and tested recovery

  NFR-009                 Auditability            Record important
                                                  create/update/approve/assign/payment
                                                  actions

  NFR-010                 Responsive UI           Support desktop, tablet and mobile
                                                  browsers

  NFR-011                 SEO                     Search-engine-friendly public listing
                                                  pages

  NFR-012                 Privacy                 Protect personal, financial and
                                                  identity data

  NFR-013                 Maintainability         Modular, documented and testable
                                                  implementation

  NFR-014                 Reliability             Consistent transactions, error
                                                  handling and retry handling

  NFR-015                 Accessibility           Target WCAG 2.2 AA where practical

  NFR-016                 Localization            Correct Tamil Unicode rendering and
                                                  input

  NFR-017                 Map integration         Responsive map display and external
                                                  navigation

  NFR-018                 File security           Validate uploads and protect private
                                                  documents

  NFR-019                 Observability           Application logs, metrics and error
                                                  monitoring

  NFR-020                 Data integrity          Enforce referential and business
                                                  constraints
  --------------------------------------------------------------------------------------

## 8.1 Security requirements

-   HTTPS/TLS.
-   Secure password hashing.
-   Multi-factor authentication for privileged roles where feasible.
-   RBAC and branch-scoped access checks on the server.
-   Protection against SQL injection, XSS, CSRF and common web
    vulnerabilities.
-   API rate limiting and abuse prevention.
-   Secure session and token lifecycle.
-   Secure private file storage.
-   File type, size and malware validation.
-   Audit logs for privileged actions.
-   Encryption at rest for sensitive information where appropriate.
-   Secrets stored outside source code.
-   Regular dependency updates and vulnerability reviews.
-   Backup encryption and access controls.
-   Incident response and account revocation procedures.

## 8.2 Performance and reliability

-   Paginate property and CRM search results.
-   Index commonly filtered fields.
-   Optimize and resize images.
-   Use object storage/CDN where appropriate.
-   Cache safe, frequently accessed public data.
-   Use background jobs for notifications and heavy processing.
-   Avoid blocking user requests on external providers.
-   Implement retries with limits and idempotency for relevant
    integrations.
-   Monitor slow database queries.
-   Test peak enquiry and appointment submission scenarios.

------------------------------------------------------------------------

# 9. Geography, localization and regulatory considerations

## 9.1 Geographic hierarchy

`India → State → District → City/Town → Locality → Property`

Initial states: - Tamil Nadu. - Karnataka.

The location master must be configurable so new states, districts,
cities and localities can be added without code changes.

## 9.2 Localization

-   English and Tamil public website.
-   English and Tamil interface translations.
-   Property descriptions may be stored separately per language.
-   English is the default language unless business configuration
    changes.
-   Customer preferred language is stored when provided.
-   Customer notifications should use the preferred language when
    translated templates exist.
-   Support Tamil Unicode in database, search, forms and exports.
-   Kannada may be considered in a future release.

## 9.3 Units and currency

-   Currency: INR.
-   Display prices using Indian numbering conventions where appropriate.
-   Support sq. ft., sq. m., cent, acre and ground.
-   Keep original entered measurements and units.
-   Avoid ambiguous rounding for land records.

## 9.4 Regulatory and legal review

The business must obtain qualified legal and tax advice on applicable
requirements. The system should be configurable to record relevant
compliance information.

Areas to review: - Real Estate (Regulation and Development) Act, 2016
and applicable state rules. - Tamil Nadu RERA requirements. - Karnataka
RERA requirements. - Project and agent registration applicability. -
Advertising and disclosure requirements. - Consumer protection and fair
advertising. - Digital personal data protection and applicable
rules/commencement provisions. - Information Technology Act and
applicable rules. - GST and tax treatment of brokerage services. -
Contract and agency/authorization agreements. - Document retention and
privacy policies.

Authorities to consult: - Tamil Nadu Real Estate Regulatory Authority
(TNRERA). - Karnataka Real Estate Regulatory Authority (K-RERA). -
Relevant tax and data protection authorities.

RERA applicability depends on the project, transaction, agent activity
and applicable exemptions. Do not assume every property listing has
identical registration requirements. A platform's document status must
not be represented as a legal title guarantee.

------------------------------------------------------------------------

# 10. Competitor benchmark

The following services are useful market references. This is a
high-level product benchmark, not a verified feature-by-feature audit.

  ------------------------------------------------------------------------------
  Competitor              Website                        Benchmark areas
  ----------------------- ------------------------------ -----------------------
  99acres                 https://www.99acres.com/       Property discovery,
                                                         filters, listing pages

  Magicbricks             https://www.magicbricks.com/   Search, resale, rental
                                                         and property content

  Housing.com             https://housing.com/           Visual discovery,
                                                         locality and listing
                                                         experience

  NoBroker                https://www.nobroker.in/       Owner-direct
                                                         positioning and
                                                         supporting services

  CommonFloor             https://www.commonfloor.com/   Historical reference;
                                                         verify current
                                                         independent market
                                                         status before treating
                                                         as active direct
                                                         competitor
  ------------------------------------------------------------------------------

## 10.1 Proposed differentiation

-   Localized service in Tamil Nadu and Karnataka.
-   Dedicated branch-based sales assistance.
-   Clear owner/source authorization records.
-   Manager-reviewed listing publication.
-   Customer self-service visit requests.
-   Property map and navigation.
-   End-to-end lead and transaction tracking.
-   Separate buyer and seller commission accounting.
-   English and Tamil customer experience.
-   Strong operational CRM rather than listing volume alone.

------------------------------------------------------------------------

# 11. Reporting and analytics

## 11.1 Management reports

  -----------------------------------------------------------------------
  Report                              Metrics
  ----------------------------------- -----------------------------------
  Property inventory                  Total, pending approval, active,
                                      reserved, sold, rented, expired

  Acquisition                         New listings by source, executive
                                      and branch

  Lead performance                    New, assigned, qualified, lost,
                                      overdue

  Lead response                       Time to first contact

  Site visits                         Requested, confirmed, completed,
                                      cancelled, no-show

  Visit conversion                    Visits resulting in
                                      negotiation/deal

  Sales                               Deals, transaction value, average
                                      deal value

  Commission                          Expected, invoiced, collected,
                                      outstanding

  Branch performance                  Inventory, leads, visits, deals and
                                      revenue

  Employee performance                Leads handled, follow-ups, visits
                                      and closures

  Marketing                           Enquiries and conversions by
                                      source/campaign

  Listing quality                     Incomplete, stale, duplicate and
                                      rejected listings
  -----------------------------------------------------------------------

## 11.2 Dashboard requirements

Dashboard filters: - Date range. - State. - Branch. - City. - Property
category. - Transaction type. - Employee. - Lead source.

Dashboard access must respect role and branch permissions. Illustrative
metrics must be clearly distinguished from actual business data.

## 11.3 KPI definitions

  -----------------------------------------------------------------------
  KPI                                 Definition
  ----------------------------------- -----------------------------------
  Lead qualification rate             Qualified leads / valid leads × 100

  Visit conversion rate               Completed visits / qualified leads
                                      × 100

  Deal conversion rate                Closed deals / qualified leads ×
                                      100

  Average deal value                  Total transaction value / closed
                                      deals

  Commission collection rate          Commission collected / commission
                                      due × 100

  Lead response time                  Time between lead creation and
                                      first recorded contact

  Listing freshness                   Active listings reviewed within
                                      configured freshness period

  Employee productivity               Defined activity/closure measures
                                      per employee
  -----------------------------------------------------------------------

The business must define reporting periods, exclusions and denominators
consistently.

------------------------------------------------------------------------

# 12. User interface and screen inventory

## 12.1 Public website screens

1.  Homepage.
2.  Property category landing page.
3.  Property search results.
4.  Property details.
5.  Property map/location section.
6.  Enquiry form.
7.  Book-a-visit form.
8.  Booking acknowledgement.
9.  About the company.
10. Contact us.
11. Branch locations.
12. Privacy policy.
13. Terms and conditions.
14. English/Tamil language selector.
15. Not found/error pages.

## 12.2 Internal administration screens

1.  Login and password recovery.
2.  Organization dashboard.
3.  Branch dashboard.
4.  Branch management.
5.  Employee management.
6.  Role and permission management.
7.  Property list.
8.  Property create/edit.
9.  Property approval queue.
10. Property detail and history.
11. Owner management.
12. Builder/partner management.
13. Document review.
14. Customer list and profile.
15. Lead list and lead detail.
16. Lead assignment.
17. Follow-up task list.
18. Site-visit calendar.
19. Site-visit detail and confirmation.
20. Employee availability settings.
21. Property matching/shortlist.
22. Negotiation and offer history.
23. Deal list and deal detail.
24. Commission configuration/records.
25. Invoice and payment records.
26. Reports and analytics.
27. Notification templates.
28. Geographic master data.
29. Audit log.
30. System configuration.

## 12.3 Core UI behavior

-   Responsive design.
-   Accessible labels and validation.
-   Clear loading, empty, error and success states.
-   Confirmation before destructive operations.
-   Pagination and filtering for large lists.
-   Role-aware navigation.
-   English/Tamil localization.
-   Consistent status labels and timestamps.
-   Avoid displaying private owner details on public pages.

------------------------------------------------------------------------

# 13. Conceptual data model and database entities

This is a logical starting point for database design. Final columns,
keys, indexes, cardinalities and normalization must be documented in the
technical design.

## 13.1 Core entities

  Entity                 Purpose
  ---------------------- -------------------------------------
  Organization           Brokerage company
  Branch                 Branch location and settings
  User                   Login identity
  Employee               Employee profile
  Role                   Role definition
  Permission             Permission definition
  UserRole               User-role assignment
  EmployeeBranch         Employee-branch association
  Owner                  Individual/company property owner
  Builder                Builder/developer record
  Partner                Inventory/referral partner
  Property               Main property record
  PropertyLocation       Address and coordinates
  PropertyFeature        Amenities and features
  PropertyMedia          Images, videos and plans
  PropertyDocument       Property-related documents
  PropertyApproval       Approval workflow history
  BrokerageAgreement     Marketing and commission agreement
  Customer               Buyer/investor/tenant contact
  CustomerPreference     Customer search requirements
  Lead                   Enquiry and sales opportunity
  LeadSource             Enquiry source master
  LeadAssignment         Assignment history
  LeadActivity           Calls, notes and follow-ups
  FollowUpTask           Scheduled next action
  SiteVisit              Property visit request/appointment
  EmployeeAvailability   Employee working time and slots
  Deal                   Transaction opportunity
  Offer                  Buyer offer/counteroffer history
  DealParty              Buyer, seller and other parties
  CommissionObligation   Amount due from a payer
  Invoice                Brokerage invoice
  Payment                Payment collection
  PaymentAllocation      Allocation to obligation/invoice
  Notification           Notification record
  NotificationTemplate   Message templates
  AuditLog               Important action history
  GeographicArea         State/district/city/locality master
  Translation            Localized content where required

## 13.2 Key relationships

-   Organization has many branches.
-   Branch has many employees and properties.
-   Employee can be associated with authorized branches.
-   Owner can have many properties.
-   Builder/partner can supply many properties.
-   Property belongs to one primary responsible branch.
-   Property has many media files and documents.
-   Property has approval history.
-   Customer can have many leads.
-   Lead may reference one property of initial interest and can have
    multiple recommended properties.
-   Lead has assignment and activity history.
-   Lead can have multiple site visits.
-   Site visit belongs to a property, customer/lead and assigned
    employee.
-   Deal can reference property and multiple parties.
-   Deal can have many offers.
-   Deal can have separate commission obligations for buyer and seller.
-   Commission obligation can have invoices and payment allocations.
-   All important business records have audit history.

## 13.3 Data design rules

-   Use stable primary keys (UUID or another approved strategy).
-   Use foreign keys for relational integrity.
-   Use decimal types for money and measurements, not floating point.
-   Store timestamps consistently in UTC and display in IST for initial
    operations.
-   Store original currency/measurement unit where needed.
-   Use explicit status fields or controlled reference tables.
-   Soft-delete or archive records where legal/business retention
    requires history.
-   Do not hard-delete financial/audit records through normal UI.
-   Separate public property content from private owner and document
    data.
-   Apply branch scoping at query and authorization layers.
-   Store document files in object storage and metadata in the
    relational database.

------------------------------------------------------------------------

# 14. API requirements and proposed endpoint catalogue

The following is a proposed REST API catalogue, not a finalized OpenAPI
contract. Exact schemas, authentication requirements, pagination, error
codes and versioning must be specified in the SRS/API specification.

Base path proposal: `/api/v1`

## 14.1 Public APIs

  ------------------------------------------------------------------------------------------------
  Method                  Endpoint                                         Purpose
  ----------------------- ------------------------------------------------ -----------------------
  GET                     `/public/properties`                             Search approved
                                                                           published properties

  GET                     `/public/properties/{propertyId}`                Get public property
                                                                           details

  GET                     `/public/locations`                              Get geographic search
                                                                           options

  GET                     `/public/property-categories`                    Get property categories

  POST                    `/public/enquiries`                              Submit guest enquiry

  POST                    `/public/site-visit-requests`                    Submit visit request

  GET                     `/public/properties/{propertyId}/availability`   Get available visit
                                                                           slots, if exposed

  GET                     `/public/branches`                               Get public branch
                                                                           information
  ------------------------------------------------------------------------------------------------

## 14.2 Authentication and administration APIs

  Method   Endpoint                 Purpose
  -------- ------------------------ ----------------------------------------
  POST     `/auth/login`            Employee login
  POST     `/auth/logout`           Logout
  POST     `/auth/refresh`          Refresh session/token where applicable
  GET      `/admin/users`           List users
  POST     `/admin/users`           Create user
  GET      `/admin/roles`           List roles
  POST     `/admin/roles`           Create/configure role
  GET      `/admin/branches`        List branches
  POST     `/admin/branches`        Create branch
  PATCH    `/admin/branches/{id}`   Update branch

## 14.3 Property and owner APIs

  Method   Endpoint                       Purpose
  -------- ------------------------------ ----------------------------
  GET      `/properties`                  Search internal properties
  POST     `/properties`                  Create property
  GET      `/properties/{id}`             Get property
  PATCH    `/properties/{id}`             Update property
  POST     `/properties/{id}/submit`      Submit for approval
  POST     `/properties/{id}/approve`     Approve property
  POST     `/properties/{id}/reject`      Reject property
  POST     `/properties/{id}/publish`     Publish approved property
  POST     `/properties/{id}/media`       Add media
  POST     `/properties/{id}/documents`   Add documents
  GET      `/owners`                      List owners
  POST     `/owners`                      Create owner
  GET      `/owners/{id}`                 Get owner
  PATCH    `/owners/{id}`                 Update owner

## 14.4 CRM and lead APIs

  Method   Endpoint                        Purpose
  -------- ------------------------------- -------------------------------
  GET      `/customers`                    Search customers
  POST     `/customers`                    Create customer
  GET      `/customers/{id}`               Get customer
  PATCH    `/customers/{id}`               Update customer
  GET      `/leads`                        Search leads
  POST     `/leads`                        Create lead
  GET      `/leads/{id}`                   Get lead
  PATCH    `/leads/{id}`                   Update lead
  POST     `/leads/{id}/assign`            Assign/reassign lead
  POST     `/leads/{id}/activities`        Record activity
  POST     `/leads/{id}/follow-ups`        Create follow-up
  POST     `/leads/{id}/recommendations`   Record shared recommendations

## 14.5 Site-visit APIs

  Method   Endpoint                         Purpose
  -------- -------------------------------- ---------------------------
  GET      `/site-visits`                   Search visits
  POST     `/site-visits`                   Create internal visit
  GET      `/site-visits/{id}`              Get visit
  POST     `/site-visits/{id}/confirm`      Confirm visit
  POST     `/site-visits/{id}/reject`       Reject request
  POST     `/site-visits/{id}/reschedule`   Reschedule
  POST     `/site-visits/{id}/cancel`       Cancel
  POST     `/site-visits/{id}/complete`     Record completion
  GET      `/employees/{id}/availability`   Get employee availability
  PUT      `/employees/{id}/availability`   Configure availability

## 14.6 Deal and finance APIs

  Method   Endpoint                        Purpose
  -------- ------------------------------- --------------------------------
  GET      `/deals`                        Search deals
  POST     `/deals`                        Create deal
  GET      `/deals/{id}`                   Get deal
  PATCH    `/deals/{id}`                   Update deal
  POST     `/deals/{id}/offers`            Record offer/counteroffer
  GET      `/deals/{id}/commissions`       Get commission obligations
  POST     `/deals/{id}/commissions`       Record agreed commission terms
  POST     `/invoices`                     Create invoice
  GET      `/invoices`                     Search invoices
  POST     `/payments`                     Record payment
  GET      `/payments`                     Search payments
  GET      `/reports/branch-performance`   Branch performance
  GET      `/reports/commission`           Commission reporting

## 14.7 API standards

-   Version APIs.
-   Validate all request payloads.
-   Enforce authentication and authorization server-side.
-   Enforce branch scope server-side.
-   Use pagination and filtering.
-   Use consistent error response structures.
-   Use idempotency for retry-sensitive operations such as payment
    recording and public booking submissions.
-   Apply rate limits to public forms.
-   Avoid exposing internal IDs or private information unnecessarily.
-   Log correlation IDs and security-relevant actions.
-   Publish OpenAPI documentation.

------------------------------------------------------------------------

# 15. External integrations

  -----------------------------------------------------------------------
  Integration             Purpose                 Priority
  ----------------------- ----------------------- -----------------------
  Google Maps or approved Map display and         Must
  map provider            directions              

  Email provider          Enquiry and booking     Must
                          messages                

  SMS provider            OTP/alerts where needed Should

  WhatsApp Business       Customer communication  Should
  Platform                                        

  Object storage          Property media and      Must
                          private documents       

  Analytics               Website usage and       Should
                          conversion              

  Search Console          SEO monitoring          Should

  Payment gateway         Online payment, future  Could
                          scope                   

  E-signature provider    Digital agreement,      Could
                          future scope            
  -----------------------------------------------------------------------

Integration rules: - Keep credentials in secure configuration/secrets
management. - Handle provider outages gracefully. - Use asynchronous
processing where suitable. - Log delivery status. - Respect consent and
provider policies. - Do not expose private API keys in frontend code. -
Map provider pricing, terms and usage limits must be reviewed before
launch.

------------------------------------------------------------------------

# 16. Acceptance criteria and UAT

The following tests form the initial business acceptance baseline.

  -----------------------------------------------------------------------
  ID                                  Acceptance criterion
  ----------------------------------- -----------------------------------
  UAT-001                             Super Admin can create and manage
                                      multiple branches

  UAT-002                             Branch Manager can access
                                      authorized branch records

  UAT-003                             Employees cannot access restricted
                                      branches or records

  UAT-004                             Company-owned and third-party
                                      inventory can be created

  UAT-005                             Owner/source authorization can be
                                      recorded

  UAT-006                             Branch Manager can approve or
                                      reject a listing

  UAT-007                             Unapproved listings do not appear
                                      publicly

  UAT-008                             Approved listings appear in public
                                      search

  UAT-009                             Customer can browse without
                                      registration

  UAT-010                             Customer can submit an enquiry
                                      without registration

  UAT-011                             Enquiry creates or links a customer
                                      and lead

  UAT-012                             Lead is routed to the appropriate
                                      branch

  UAT-013                             Authorized employee can assign and
                                      reassign a lead

  UAT-014                             Sales employee can record
                                      follow-ups

  UAT-015                             Customer can submit a site-visit
                                      request

  UAT-016                             System checks employee/time-slot
                                      conflicts

  UAT-017                             Authorized employee can confirm,
                                      reject or reschedule a visit

  UAT-018                             Customer receives configured
                                      booking notification

  UAT-019                             Property map marker is displayed
                                      when valid coordinates exist

  UAT-020                             Get Directions opens the configured
                                      external map service

  UAT-021                             Public map does not expose
                                      restricted exact location

  UAT-022                             English and Tamil website content
                                      can be displayed

  UAT-023                             Deal and offer history can be
                                      recorded

  UAT-024                             Buyer and seller commission
                                      obligations can be separately
                                      recorded

  UAT-025                             Partial payments and outstanding
                                      amounts are tracked

  UAT-026                             Finance can view authorized
                                      collection reports

  UAT-027                             Management can view branch and
                                      organization reports according to
                                      permissions

  UAT-028                             Critical actions appear in audit
                                      history

  UAT-029                             Unauthorized users cannot access
                                      private documents

  UAT-030                             Sold/rented/withdrawn properties
                                      cannot accept new visit requests
  -----------------------------------------------------------------------

## 16.1 Test categories

-   Functional testing.
-   Integration testing.
-   Role/permission testing.
-   Branch isolation testing.
-   Public form abuse/rate-limit testing.
-   Site-visit concurrency testing.
-   Map and navigation testing.
-   English/Tamil localization testing.
-   Responsive browser testing.
-   Accessibility testing.
-   Security testing.
-   Performance/load testing.
-   Backup and restore testing.
-   User acceptance testing.

------------------------------------------------------------------------

# 17. Risks and mitigation

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Fake or unauthorized    Customer trust/legal    Authorization capture
  listings                exposure                and approval

  Incorrect property      Complaints and disputes Mandatory fields and
  details                                         manager review

  Stale availability      Failed visits and poor  Expiry/review reminders
                          experience              

  Duplicate leads         Conflicting follow-up   Duplicate detection and
                                                  history linking

  Slow lead response      Lost opportunities      Assignment rules and
                                                  SLA reminders

  Employee turnover       Lost customer context   Centralized CRM and
                                                  reassignment

  Appointment clashes     Poor customer           Availability and
                          experience              conflict checks

  Incorrect coordinates   Navigation failure      Coordinate validation
                                                  and correction

  Exact location exposure Owner privacy/safety    Configurable location
                          risk                    precision

  Commission disputes     Revenue loss            Written terms and
                                                  payer-wise records

  Document leakage        Privacy and security    Private storage and
                          impact                  access controls

  Regulatory              Legal exposure          Qualified legal review
  non-compliance                                  and configurable
                                                  records

  Branch data leakage     Confidentiality breach  Server-side branch
                                                  authorization

  Integration outages     Notification/map        Graceful failure and
                          disruption              retry strategy

  Poor search performance Customer abandonment    Indexing, pagination
                                                  and monitoring
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 18. Development roadmap

Indicative roadmap for a focused team. Actual schedule depends on
staffing, integration decisions, data readiness and scope.

  -----------------------------------------------------------------------
  Phase                   Scope                   Indicative timeline
  ----------------------- ----------------------- -----------------------
  1                       Foundation,             Weeks 1--3
                          authentication, roles,  
                          branches and geographic 
                          masters                 

  2                       Property and owner      Weeks 4--6
                          management, documents   
                          and manager approval    

  3                       Public website, search, Weeks 7--9
                          property pages,         
                          English/Tamil           

  4                       Customer, CRM, leads,   Weeks 10--11
                          assignment and          
                          follow-ups              

  5                       Site-visit booking,     Weeks 12--13
                          employee availability   
                          and map navigation      

  6                       Negotiation, deals,     Weeks 14--15
                          buyer/seller commission 
                          and payments            

  7                       Reports, notifications  Week 16
                          and external            
                          integrations            

  8                       QA, security, UAT,      Weeks 17--18
                          deployment and launch   
  -----------------------------------------------------------------------

## 18.1 MVP release recommendation

The first release should include: - Branch and employee management. -
Property and owner management. - Property approval and publication. -
English/Tamil public website. - Property search and details. - Guest
enquiries. - CRM and lead assignment. - Follow-up management. - Online
site-visit requests and confirmation. - Map display and external
navigation. - Basic deal and commission records. - Basic management
reports.

Defer advanced AI recommendations, native mobile apps, payment gateway,
automated valuation and advanced marketing automation.

------------------------------------------------------------------------

# 19. Suggested technology direction

This is an implementation recommendation, not a business constraint.

  Layer               Suggested technology
  ------------------- ---------------------------------------------------
  Frontend            React or Next.js
  Backend             Java with Spring Boot
  API                 REST, versioned
  Database            PostgreSQL
  Search              PostgreSQL full-text search initially
  Cache               Redis if justified
  File storage        S3-compatible object storage
  Authentication      Spring Security
  Authorization       RBAC plus branch-scoped policies
  Background jobs     Durable job/queue mechanism
  Maps                Google Maps or another approved provider
  Deployment          Docker on cloud/VPS
  Monitoring          Spring Boot Actuator and centralized logs/metrics
  API documentation   OpenAPI/Swagger
  Testing             JUnit, integration and browser automation tools

Architecture should separate business domains and avoid coupling public
website presentation to internal business workflows. Exact deployment
topology should be selected after non-functional and operational
requirements are validated.

------------------------------------------------------------------------

# 20. Supporting project documentation pack

The BRD defines the business need and scope. The following documents
should be created as the implementation baseline.

  ------------------------------------------------------------------------
  Document           Purpose           Key contents      Status
  ------------------ ----------------- ----------------- -----------------
  1\. BRD            Defines business  Objectives,       Included in this
                     requirements      scope,            file
                                       stakeholders,     
                                       workflows, rules, 
                                       KPIs              

  2\. SRS            Defines detailed  Functional        Next
                     system behavior   requirements,     
                                       validations,      
                                       state             
                                       transitions,      
                                       error cases       

  3\. User role and  Defines access    Roles, actions,   Initial matrix
  permission matrix  control           record scope,     included; expand
                                       exceptions        

  4\. UI/UX          Defines screens   Wireframes, field Screen inventory
  specification      and interactions  behavior, states, included
                                       navigation        

  5\. Database       Defines physical  ERD, tables,      Logical entities
  design document    data model        columns, keys,    included
                                       indexes,          
                                       constraints       

  6\. Workflow       Defines business  Property, lead,   Initial workflows
  specification      state transitions visit, deal and   included
                                       commission        
                                       workflows         

  7\. API            Defines           Endpoint schemas, Endpoint
  specification      integration       auth, validation, catalogue
                     contracts         errors, examples  included

  8\. Test plan and  Defines           Functional,       Initial
  test cases         verification      integration,      acceptance
                                       security, UAT     criteria included
                                       test cases        

  9\. Deployment and Defines           Environments,     To prepare
  operations guide   production        secrets, backups, 
                     operations        monitoring,       
                                       rollback          

  10\. Data          Defines legacy    Templates,        To prepare
  migration/import   data onboarding   validation,       
  guide                                duplicate         
                                       handling,         
                                       reconciliation    

  11\. Security and  Defines data      Threat model,     To prepare
  privacy design     protection        retention,        
                                       consent, access,  
                                       incident response 

  12\. User          Defines business  Admin, manager,   To prepare
  manuals/SOPs       operations        acquisition,      
                                       sales and finance 
                                       procedures        
  ------------------------------------------------------------------------

## 20.1 SRS document outline

1.  Introduction and purpose.
2.  Product overview.
3.  User classes and roles.
4.  System context and assumptions.
5.  Functional requirements by module.
6.  Field-level specifications.
7.  Validation rules.
8.  Business rules.
9.  State transition definitions.
10. Permissions and branch data scope.
11. Notifications and templates.
12. API behavior.
13. Non-functional requirements.
14. Error handling.
15. Audit and reporting.
16. Acceptance criteria.
17. Open questions and traceability.

## 20.2 UI/UX specification outline

For every screen, document: - Screen ID and name. - Purpose. - User
roles. - Entry point and navigation. - Fields and field types. -
Required/optional status. - Validation and error messages. - Actions and
button behavior. - Loading, empty and error states. - Responsive
behavior. - English/Tamil translations. - Permission rules. - API
dependencies.

## 20.3 Database design document outline

For every table, document: - Table name and purpose. - Column name and
data type. - Primary key. - Foreign keys. - Nullability and defaults. -
Unique constraints. - Check constraints. - Indexes. -
Relationships/cardinality. - Branch ownership/scope. - Retention and
archival policy. - Sensitive data classification.

Deliverables: - Entity Relationship Diagram (ERD). - Data dictionary. -
SQL migration scripts. - Index strategy. - Data retention policy.

## 20.4 API specification outline

For every endpoint, document: - HTTP method and path. - Purpose. -
Authentication requirements. - Required role/permission. - Branch
scope. - Path/query parameters. - Request schema. - Response schema. -
Validation rules. - Error codes. - Pagination/sorting. - Idempotency and
retry behavior. - Example requests and responses.

Deliverable: OpenAPI specification.

## 20.5 Test documentation outline

-   Test strategy.
-   Test environment and test data.
-   Requirement-to-test traceability.
-   Functional test cases.
-   Negative validation cases.
-   Role/permission test cases.
-   Branch isolation tests.
-   Concurrency tests for site visits.
-   Integration tests.
-   Security tests.
-   Performance tests.
-   Localization tests.
-   UAT sign-off.

## 20.6 Operational SOPs

Create separate standard operating procedures for: 1. Property sourcing
and owner onboarding. 2. Property data entry and media upload. 3.
Document review and property approval. 4. Listing publication and
expiry. 5. Lead assignment and first contact. 6. Customer qualification
and follow-up. 7. Site-visit scheduling and completion. 8. Negotiation
and deal closure. 9. Commission agreement and collection. 10. Customer
data access and privacy requests. 11. Employee onboarding, transfer and
offboarding. 12. Incident handling and system downtime.

------------------------------------------------------------------------

# 21. Open decisions to resolve before implementation

These are not assumed decisions. The business owner/product owner should
finalize them during SRS and solution design.

  -----------------------------------------------------------------------
  ID                      Decision                Why it matters
  ----------------------- ----------------------- -----------------------
  OD-001                  Exact first-launch      Branch setup and
                          cities and branch       service areas
                          locations               

  OD-002                  Number of employees per Assignment and capacity
                          branch                  

  OD-003                  Lead assignment         Round-robin, manager
                          strategy                assignment, workload or
                                                  hybrid

  OD-004                  Lead response SLA       Escalation and
                                                  performance

  OD-005                  Site-visit slot         Scheduling engine
                          duration and buffers    

  OD-006                  Branch working days and Available booking slots
                          holidays                

  OD-007                  Who can confirm visits  Manager, assigned
                                                  employee or booking
                                                  coordinator

  OD-008                  Public location         Owner privacy and
                          precision policy        visitor safety

  OD-009                  Commission rates and    Finance calculations
                          agreement templates     

  OD-010                  Tax invoice and GST     Accounting compliance
                          workflow                

  OD-011                  Employee                Payroll and sales
                          incentive/commission    incentives
                          sharing                 

  OD-012                  Property listing expiry Inventory freshness
                          period                  

  OD-013                  Required documents per  Verification workflow
                          property category       

  OD-014                  Customer retention and  Privacy and legal
                          deletion policy         compliance

  OD-015                  Map provider and budget Integration
                                                  implementation

  OD-016                  Email, SMS and WhatsApp Notifications
                          providers               

  OD-017                  Exact Tamil translation Content quality
                          ownership/review        

  OD-018                  Whether                 Future access model
                          builders/partners get a 
                          portal                  

  OD-019                  Whether customer login  Customer portal roadmap
                          is needed later         

  OD-020                  Whether online payments Payment gateway and
                          are required later      reconciliation
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 22. Final recommendation and delivery sequence

The recommended implementation sequence is:

1.  Approve this BRD as the business baseline.
2.  Resolve the open decisions that affect architecture and operations.
3.  Prepare detailed SRS with field-level requirements and state
    transitions.
4.  Create UI/UX wireframes for public website and internal
    administration.
5.  Finalize ERD, data dictionary and database constraints.
6.  Finalize API contracts and authorization rules.
7.  Implement property and branch foundations.
8.  Implement public discovery and guest enquiries.
9.  Implement CRM and site-visit booking.
10. Implement deals, commissions and reporting.
11. Complete security, integration, UAT and operational readiness.
12. Launch one or two pilot branches before expanding across both
    states.

**Core product principle:** Every property, customer enquiry, site
visit, deal and commission must be traceable to a responsible branch and
an accountable employee, while Super Admin retains organization-wide
visibility.

------------------------------------------------------------------------

# Appendix A -- Glossary

  -----------------------------------------------------------------------
  Term                                Meaning
  ----------------------------------- -----------------------------------
  Brokerage                           Fee earned for facilitating a
                                      property transaction

  Listing                             Property record published or
                                      intended for publication

  Inventory source                    Company, owner, builder or partner
                                      supplying the property

  Lead                                Potential business opportunity
                                      created from an enquiry

  Customer                            Buyer, investor or tenant contact

  Site visit                          Customer appointment to inspect a
                                      property

  Branch                              Local operating unit of the
                                      brokerage company

  Branch Manager                      Person responsible for branch
                                      operations and property approval

  Deal                                Tracked transaction opportunity

  Commission obligation               Amount agreed as payable by a
                                      specific party

  Public location                     Location information displayed to
                                      website visitors

  Private document                    Document restricted to authorized
                                      internal users

  UAT                                 User Acceptance Testing
  -----------------------------------------------------------------------

# Appendix B -- Requirement traceability starter

  -----------------------------------------------------------------------
  Business objective                  Related requirements/modules
  ----------------------------------- -----------------------------------
  BO-01 Online presence               WEB-001 to WEB-020

  BO-02 Inventory control             PROP-001 to PROP-020

  BO-03 Property acquisition          Owner/builder/partner management

  BO-04 Lead conversion               CRM and lead management

  BO-05 Customer experience           Website, enquiry, localization

  BO-06 Visit coordination            Site-visit booking and availability

  BO-07 Deal visibility               Negotiation and deal management

  BO-08 Revenue control               Commission and finance

  BO-09 Geographic expansion          Branch and geographic masters

  BO-10 Management visibility         Reporting and analytics

  BO-11 Customer trust                Authorization, verification and
                                      document controls

  BO-12 Scalability                   Architecture and non-functional
                                      requirements
  -----------------------------------------------------------------------

# Appendix C -- Document status

This file consolidates the finalized business requirements and outlines
the supporting implementation documents. It includes the initial logical
data model, API catalogue, screen inventory, workflows and acceptance
criteria. It is not yet a complete technical SRS, physical database
schema, production OpenAPI contract, detailed UI design or legal
compliance opinion. Those artifacts should be produced and reviewed
before implementation and launch.

**End of document.**
