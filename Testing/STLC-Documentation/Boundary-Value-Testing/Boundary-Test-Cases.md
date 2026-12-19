# TIMEFLOW - Boundary Value Test Cases

| ID | Boundary | Input / Condition | Expected Result | Status |
|---|---|---|---|---|
| DC-BV-001 | Start of day | 00:00:00 | Correct midnight display | Not Run |
| DC-BV-002 | Last second before noon | 11:59:59 | Correct AM display | Not Run |
| DC-BV-003 | Noon transition | 12:00:00 | Correct PM display | Not Run |
| DC-BV-004 | Last second of day | 23:59:59 | Correct 24-hour display | Not Run |
| DC-BV-005 | Day rollover | 23:59:59 to 00:00:00 | Date advances correctly | Not Run |
| DC-BV-006 | Hour rollover | 10:59:59 to 11:00:00 | Hour and minute update correctly | Not Run |
| DC-BV-007 | Minute rollover | 10:14:59 to 10:15:00 | Minute updates correctly | Not Run |
| DC-BV-008 | Single digit hour | 01:00:00 | Leading zero if required | Not Run |
| DC-BV-009 | Single digit minute | 10:05:00 | Leading zero if required | Not Run |
| DC-BV-010 | Single digit second | 10:00:07 | Leading zero if required | Not Run |
| DC-BV-011 | Month end | 30th or 31st to next month | Correct calendar date | Not Run |
| DC-BV-012 | February leap year | February 29 | Valid date | Not Run |
| DC-BV-013 | February non-leap year | February 28 to March 1 | Correct date transition | Not Run |
| DC-BV-014 | Year end | December 31 to January 1 | Year increments | Not Run |
| DC-BV-015 | Greeting boundary | Just before and after configured greeting transition | Correct greeting | Not Run |

Greeting transition times must be confirmed from requirements or implementation.
