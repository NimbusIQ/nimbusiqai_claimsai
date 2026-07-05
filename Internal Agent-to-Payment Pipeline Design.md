# Internal Agent-to-Payment Pipeline Design

This document outlines the architecture and function calls for the internal Agent-to-Payment pipeline within the Scott Architecture Dealership Ecosystem. This pipeline automates the financial settlement of a vehicle purchase, from calculating the final payment to processing the transaction and initiating the funding process.

## 1. Pipeline Overview

The Agent-to-Payment pipeline is a series of automated steps orchestrated by the **Deal Structuring Agent** and the **Funding Acceleration Agent**. It is triggered after a customer has agreed to a deal structure and is ready to proceed with the purchase. The primary goal is to create a secure, auditable, and efficient flow of funds from the customer and lender to the dealership.

## 2. Key Components and Function Calls

The pipeline is composed of several microservices and external API integrations, each with specific functions.

### 2.1. Payment Calculation Service

This internal service is responsible for calculating the final, precise amounts for the down payment, monthly payments, and any other charges.

**Function Call:** `calculate_final_payment`

- **Description:** Takes the finalized deal structure and calculates the exact payment amounts, including taxes, fees, and prorated charges.
- **Agent Caller:** Deal Structuring Agent
- **Parameters:**
    - `deal_id: string`
    - `deal_structure: object` (Vehicle price, trade-in value, down payment, interest rate, term, backend products)
    - `tax_rates: object` (State, county, city sales tax)
    - `dealership_fees: array` (Documentation fee, title fee, etc.)
- **Returns:**
    - `final_payment_summary: object`
        - `down_payment_due: float`
        - `first_monthly_payment: float`
        - `total_amount_financed: float`
        - `full_payment_schedule: array`

### 2.2. Payment Gateway Service

This component integrates with a third-party payment processor (e.g., Stripe, Braintree) to securely handle customer payments.

**Function Call:** `process_down_payment`

- **Description:** Securely processes the customer's down payment using a credit card, debit card, or ACH transfer.
- **Agent Caller:** Deal Structuring Agent (after customer confirmation)
- **Parameters:**
    - `deal_id: string`
    - `customer_id: string`
    - `payment_amount: float`
    - `payment_method_token: string` (A secure token representing the customer's payment information, obtained from the frontend)
- **Returns:**
    - `transaction_id: string`
    - `status: string` ("succeeded", "failed", "pending")
    - `receipt_url: string`

### 2.3. Lender Integration Service

This service communicates with the chosen lender's API to submit the financing application and retrieve the funding status.

**Function Call:** `submit_financing_application`

- **Description:** Submits the complete deal package to the lender for final approval and funding.
- **Agent Caller:** Funding Acceleration Agent
- **Parameters:**
    - `lender_id: string`
    - `deal_package: object` (Customer info, credit report, vehicle info, deal structure, signed documents)
- **Returns:**
    - `application_id: string`
    - `status: string` ("approved", "pending_stipulations", "declined")
    - `stipulations: array` (List of required documents or conditions, if any)

**Function Call:** `check_funding_status`

- **Description:** Periodically checks the status of a submitted financing application.
- **Agent Caller:** Funding Acceleration Agent
- **Parameters:**
    - `lender_id: string`
    - `application_id: string`
- **Returns:**
    - `status: string` ("funded", "pending", "declined")
    - `funding_date: string` (If funded)
    - `funded_amount: float` (If funded)

## 3. Data Flow and Sequence

The following sequence diagram illustrates the flow of information and function calls within the Agent-to-Payment pipeline.

```mermaid
sequenceDiagram
    participant Customer
    participant AI_Concierge
    participant Deal_Structuring_Agent
    participant Funding_Acceleration_Agent
    participant Payment_Gateway
    participant Lender_API

    Customer->>AI_Concierge: Agrees to deal
    AI_Concierge->>Deal_Structuring_Agent: Trigger Finalize Deal
    Deal_Structuring_Agent->>Deal_Structuring_Agent: calculate_final_payment()
    Deal_Structuring_Agent->>AI_Concierge: Present final payment summary
    Customer->>AI_Concierge: Submits payment info
    AI_Concierge->>Payment_Gateway: Tokenize payment method
    Payment_Gateway-->>AI_Concierge: Return payment_method_token
    AI_Concierge->>Deal_Structuring_Agent: Send payment_method_token
    Deal_Structuring_Agent->>Payment_Gateway: process_down_payment()
    Payment_Gateway-->>Deal_Structuring_Agent: Return transaction_id
    Deal_Structuring_Agent->>Funding_Acceleration_Agent: Down payment received, ready for funding
    Funding_Acceleration_Agent->>Lender_API: submit_financing_application()
    Lender_API-->>Funding_Acceleration_Agent: Return application_id and status
    loop Periodically
        Funding_Acceleration_Agent->>Lender_API: check_funding_status()
        Lender_API-->>Funding_Acceleration_Agent: Return funding status
    end
    Funding_Acceleration_Agent->>Deal_Structuring_Agent: Notify of funding completion
```

## 4. Security and Compliance

- **PCI Compliance:** All handling of customer payment information MUST be compliant with the Payment Card Industry Data Security Standard (PCI DSS). This is achieved by using a tokenization strategy where sensitive payment data never touches the application's servers.
- **Data Encryption:** All communication between services and with external APIs MUST be encrypted using TLS 1.2 or higher.
- **Access Control:** Each service and agent has the minimum necessary permissions to perform its function. For example, the `Funding_Acceleration_Agent` does not have access to the `process_down_payment` function.
- **Auditing:** Every function call and state change in the pipeline is logged with the `correlation_id` to a central, immutable audit log. This ensures a complete and verifiable record of every transaction.
