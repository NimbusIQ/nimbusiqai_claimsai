# Agent-to-Agent (A2A) Protocol & Orchestration Layer

This document defines the communication protocol, message schemas, and orchestration architecture for the multi-agent system within the Scott Architecture Dealership Ecosystem. The design prioritizes security, scalability, and simplicity, enabling seamless collaboration between specialized AI agents.

## 1. A2A Communication Protocol

The A2A protocol is based on an asynchronous, message-oriented paradigm, using a central message bus for all inter-agent communication. This decouples agents, allowing them to be developed, deployed, and scaled independently.

- **Transport:** Google Cloud Pub/Sub will be used as the message bus. Each agent will have its own subscription to a central topic, filtering for messages addressed to it.
- **Format:** All messages will be JSON-encoded, following a standardized schema.
- **Security:** Communication with the Pub/Sub topic will be secured using Google Cloud IAM and service accounts. Each agent will have a dedicated service account with permissions only to publish to the central topic and pull from its own subscription.

## 2. Standard Message Schema

Every message exchanged between agents MUST conform to the following standard envelope. This ensures consistency and allows the Orchestrator to effectively route and track tasks.

```json
{
  "message_id": "uuid",
  "correlation_id": "uuid",
  "timestamp": "ISO_8601_datetime",
  "sender_agent_id": "string",
  "recipient_agent_id": "string",
  "message_type": "enum (TASK_REQUEST, TASK_RESPONSE, STATUS_UPDATE, ERROR_NOTIFICATION)",
  "task_name": "string",
  "payload": {
    // Task-specific data
  },
  "metadata": {
    "deal_id": "string",
    "customer_id": "string",
    "priority": "integer (1-5)"
  }
}
```

### Message Schema Fields

| Field | Description |
|---|---|
| `message_id` | A unique identifier for this specific message. |
| `correlation_id` | A unique identifier that links all messages related to a single, multi-step task. |
| `timestamp` | The UTC timestamp when the message was created. |
| `sender_agent_id` | The unique identifier of the agent sending the message (e.g., `deal_structuring_agent`). |
| `recipient_agent_id` | The unique identifier of the intended recipient agent (e.g., `credit_intelligence_agent`). |
| `message_type` | The purpose of the message. |
| `task_name` | A specific task to be performed (e.g., `get_credit_tier`, `calculate_rate_spread`). |
| `payload` | A JSON object containing the data required to perform the task. The structure of the payload is specific to the `task_name`. |
| `metadata` | Additional context for routing, prioritization, and logging. |

### Example Message: Credit Tier Request

This example shows the **Deal Structuring Agent** requesting a customer's credit tier from the **Credit Intelligence Agent**.

```json
{
  "message_id": "a1b2c3d4-e5f6-7890-1234-567890abcdef",
  "correlation_id": "xyz-deal-98765",
  "timestamp": "2026-03-06T14:30:00Z",
  "sender_agent_id": "deal_structuring_agent",
  "recipient_agent_id": "credit_intelligence_agent",
  "message_type": "TASK_REQUEST",
  "task_name": "get_credit_tier",
  "payload": {
    "customer_info": {
      "first_name": "John",
      "last_name": "Doe",
      "address": "123 Main St, Anytown, USA",
      "ssn_last_4": "1234"
    }
  },
  "metadata": {
    "deal_id": "xyz-deal-98765",
    "customer_id": "cust-abc-123",
    "priority": 3
  }
}
```

## 3. Agent Orchestration Layer

The **Agent Orchestrator** is a central service that manages the flow of tasks and information between agents. It is not an agent itself but rather the conductor of the agent ecosystem.

**Technology:** The Orchestrator will be implemented as a set of serverless functions (e.g., Google Cloud Functions) that are triggered by messages on the central Pub/Sub topic.

### Key Responsibilities

1.  **Task Initiation:** The Orchestrator initiates complex, multi-step workflows. For example, when a new customer is created, the Orchestrator would dispatch the initial `get_credit_tier` task to the `credit_intelligence_agent`.

2.  **State Management:** The Orchestrator maintains the state of each `correlation_id`, tracking which steps have been completed and what the next step is. This state can be stored in a fast-access database like Redis or Firestore.

3.  **Conditional Routing:** The Orchestrator can route messages based on the content of the payload. For example, after the `credit_intelligence_agent` returns a credit tier, the Orchestrator would route this information to the `deal_structuring_agent` to begin building a deal.

4.  **Error Handling and Retries:** If an agent fails to respond or returns an error, the Orchestrator is responsible for implementing retry logic or escalating the issue to a human operator or a specialized error-handling agent.

5.  **Logging and Auditing:** The Orchestrator logs every message and state transition, creating a complete audit trail for every transaction. This is crucial for debugging, performance analysis, and compliance.

### Orchestration Workflow Example

1.  **Trigger:** A new customer submits their information through the **AI Concierge Experience** (Layer 3).
2.  **Initiation:** The application backend publishes a `TASK_REQUEST` message with `task_name: "start_new_deal"`.
3.  **Orchestrator Action:** The Orchestrator's `start_new_deal` function is triggered.
    - It generates a new `correlation_id`.
    - It publishes a new `TASK_REQUEST` to the `credit_intelligence_agent` with `task_name: "get_credit_tier"`.
    - It updates its internal state for the `correlation_id` to `"AWAITING_CREDIT_TIER"`.
4.  **Agent Response:** The `credit_intelligence_agent` performs the soft pull and publishes a `TASK_RESPONSE` with the customer's credit tier.
5.  **Orchestrator Action:** The Orchestrator's `process_credit_response` function is triggered.
    - It updates the state for the `correlation_id` to `"AWAITING_DEAL_STRUCTURE"`.
    - It publishes a new `TASK_REQUEST` to the `deal_structuring_agent` with `task_name: "create_initial_deal_structure"`, including the credit tier in the payload.
6.  **Continuation:** This process continues, with the Orchestrator guiding the transaction through deal structuring, product penetration, and finalization, until the workflow is complete.
