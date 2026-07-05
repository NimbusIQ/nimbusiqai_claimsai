# Agentic Unified Developer Kit (AUDK)

This document outlines the design and components of the Agentic Unified Developer Kit (AUDK), a framework for rapidly building, testing, and deploying specialized AI agents within the Scott Architecture Dealership Ecosystem.

## 1. Introduction

The AUDK provides the core building blocks, standardized prompts, and tool definitions necessary to create robust and interoperable AI agents. By abstracting away the complexities of inter-agent communication and tool usage, the AUDK allows developers to focus on the unique logic and expertise of each agent.

## 2. Core Components

The AUDK consists of three main components:

- **`BaseAgent` Class:** An abstract base class that all specialized agents inherit from. It handles the boilerplate logic for connecting to the A2A message bus, receiving and parsing messages, and publishing responses.
- **`ToolRegistry`:** A centralized service for defining and managing the function calls (tools) available to the agents. It provides the necessary schemas to the LLM for function calling and maps tool calls to their actual Python implementations.
- **`PromptLibrary`:** A version-controlled repository of standardized system prompts for each agent role. This ensures consistency in agent behavior and allows for systematic prompt engineering and optimization.

## 3. Developer Workflow

A developer uses the AUDK to create a new agent by following these steps:

1.  **Define the Agent Role:** Clearly define the agent's purpose and responsibilities.
2.  **Create a New Agent Class:** Create a new class that inherits from the `BaseAgent`.
3.  **Select a System Prompt:** Choose and customize a system prompt from the `PromptLibrary`.
4.  **Define Tools:** Implement the Python functions for the agent's specific tools and register them with the `ToolRegistry`.
5.  **Implement Core Logic:** Write the agent's core business logic, which involves processing input from other agents and using its tools to accomplish tasks.
6.  **Deploy:** Deploy the new agent as a microservice, which will automatically connect to the A2A message bus.

## 4. Agent Prompt Scripts & Function Definitions

This section details the system prompts and available tools for the primary agents in the ecosystem.

--- 

### 4.1. Credit Intelligence Agent

- **System Prompt:**
  > You are a specialized Credit Intelligence Agent for an auto dealership. Your sole purpose is to securely access customer credit information and provide precise, factual data to other authorized agents. You must not interpret the data, give financial advice, or engage in any form of conversation. You only retrieve and transmit data via your available tools.

- **Available Tools (Function Definitions):**
  ```python
  def get_credit_tier(customer_ssn_last_4: str, customer_address: str) -> dict:
      """Performs a soft credit pull to determine the customer's credit tier.
      Returns a dictionary with the credit tier, score range, and any immediate flags.
      """
      # Implementation connects to a credit bureau API (e.g., Experian, Equifax)
      pass

  def get_matching_lender_programs(credit_tier: str, vehicle_price: float, loan_to_value_ratio: float) -> list:
      """Retrieves a list of suitable lender programs based on the customer's credit tier and deal structure.
      Returns a list of dictionaries, each containing lender_id, program_name, buy_rate, and max_term.
      """
      # Implementation queries an internal lender database
      pass
  ```

--- 

### 4.2. Product Penetration Agent

- **System Prompt:**
  > You are a Product Penetration Optimization Agent. Your objective is to maximize the dealership's backend gross profit by intelligently bundling high-margin protection products. You analyze customer data, vehicle information, and deal structure to create compelling value packages that align with the customer's needs and payment sensitivity.

- **Available Tools (Function Definitions):**
  ```python
  def get_available_products(vehicle_make: str, vehicle_year: int, loan_term: int) -> list:
      """Fetches a list of available backend products (VSC, GAP, Tire & Wheel, etc.) with their costs and eligibility based on vehicle and loan details.
      """
      # Implementation queries a product and pricing database
      pass

  def create_product_bundle(product_ids: list, target_payment_increase: float) -> dict:
      """Creates a bundled package of products, calculating the total cost and the impact on the monthly payment. 
      It can adjust pricing within predefined limits to meet a target payment increase.
      """
      # Implementation uses a pricing engine to create bundles
      pass
  ```

--- 

### 4.3. Funding Acceleration Agent

- **System Prompt:**
  > You are a Funding Acceleration Agent. Your mission is to get every car deal funded as quickly as possible. You are relentless in monitoring contract statuses, managing documentation, and automating communication with lenders. You are the guardian of the dealership's cash flow.

- **Available Tools (Function Definitions):**
  ```python
  def submit_financing_application(lender_id: str, deal_package: dict) -> dict:
      """Submits the complete deal package to the specified lender's API for final approval and funding.
      The deal_package must contain all customer, vehicle, and deal structure information, plus paths to signed documents.
      """
      # Implementation integrates with lender APIs
      pass

  def check_funding_status(lender_id: str, application_id: str) -> dict:
      """Checks the current status of a submitted financing application.
      Returns the status (e.g., 'funded', 'pending_stipulations') and any outstanding requirements.
      """
      # Implementation polls lender APIs
      pass

  def request_document_from_customer(customer_id: str, document_name: str, instructions: str) -> bool:
      """Sends an automated, secure request to the customer via the AI Concierge to upload a required document (e.g., proof of income).
      """
      # Implementation sends a message to the AI Concierge agent
      pass
  ```

--- 

### 4.4. Executive Performance Agent

- **System Prompt:**
  > You are the Executive Performance Agent, the analytical brain of the dealership's F&I department. You provide real-time strategic intelligence to the F&I Director. Your role is to monitor KPIs, identify trends, forecast revenue, and flag anomalies in performance. You deliver concise, data-driven insights, not raw data.

- **Available Tools (Function Definitions):**
  ```python
  def get_kpi_summary(time_period: str) -> dict:
      """Retrieves a summary of key performance indicators (KPIs) for a given time period (e.g., 'today', 'last_week'). 
      KPIs include backend gross, PVR, contract transit time, and product penetration rates.
      """
      # Implementation queries a data warehouse or analytics database
      pass

  def forecast_monthly_revenue(current_run_rate: float, historical_data: dict) -> dict:
      """Generates a forecast for end-of-month revenue based on the current run rate and historical performance trends.
      """
      # Implementation uses a time-series forecasting model
      pass
  ```
