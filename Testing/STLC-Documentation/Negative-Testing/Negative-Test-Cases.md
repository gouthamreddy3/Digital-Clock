# TIMEFLOW - Negative Test Cases

| ID | Scenario | Condition | Expected Behaviour | Status |
|---|---|---|---|---|
| DC-NEG-001 | JavaScript unavailable | Disable JavaScript | Application handles unavailable script gracefully | Not Run |
| DC-NEG-002 | Missing clock element | Remove required DOM element in test copy | No uncontrolled script failure | Not Run |
| DC-NEG-003 | Invalid time value | Supply invalid date to tested function | Safe handling | Not Run |
| DC-NEG-004 | Missing date element | Remove date element in test copy | No uncontrolled failure | Not Run |
| DC-NEG-005 | Missing theme control | Remove theme control in test copy | Clock remains usable | Not Run |
| DC-NEG-006 | Rapid theme switching | Click theme control repeatedly | No broken interface | Not Run |
| DC-NEG-007 | Refresh during update | Reload page repeatedly | Clock initializes correctly | Not Run |
| DC-NEG-008 | Unsupported browser feature | Restrict a required API in test copy | Graceful handling where required | Not Run |
| DC-NEG-009 | System time changes | Change system time while running | Display follows defined time source | Not Run |
| DC-NEG-010 | Long-running tab | Keep application open | No progressive failure | Not Run |

Do not modify production files to create negative test conditions. Use a separate test copy or controlled test environment.
