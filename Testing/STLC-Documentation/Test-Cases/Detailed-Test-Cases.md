# TIMEFLOW - Detailed Test Cases

All cases initially have status Not Run.

| ID | Scenario | Test Input / Condition | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| DC-TC-001 | Application launch | Open index.html | Clock loads successfully | Pending | Not Run |
| DC-TC-002 | Initial time display | Current system time | Correct time appears | Pending | Not Run |
| DC-TC-003 | Seconds update | Observe for 5 seconds | Seconds advance correctly | Pending | Not Run |
| DC-TC-004 | Minute transition | Time changes from 10:14:59 | Next display is 10:15:00 | Pending | Not Run |
| DC-TC-005 | 12-hour midnight | 00:05:09 | 12:05:09 AM | Pending | Not Run |
| DC-TC-006 | 12-hour noon | 12:00:00 | 12:00:00 PM | Pending | Not Run |
| DC-TC-007 | 12-hour afternoon | 15:30:45 | 03:30:45 PM | Pending | Not Run |
| DC-TC-008 | 24-hour midnight | 00:05:09 | 00:05:09 | Pending | Not Run |
| DC-TC-009 | 24-hour afternoon | 15:30:45 | 15:30:45 | Pending | Not Run |
| DC-TC-010 | Single digit padding | 09:05:07 | Leading zeros displayed | Pending | Not Run |
| DC-TC-011 | Date display | Known test date | Correct date appears | Pending | Not Run |
| DC-TC-012 | Weekday display | Known calendar date | Correct weekday appears if implemented | Pending | Not Run |
| DC-TC-013 | Month rollover | Last day of month to next day | Correct next date | Pending | Not Run |
| DC-TC-014 | Year rollover | December 31 to January 1 | Correct year transition | Pending | Not Run |
| DC-TC-015 | Leap year | February 28, leap year | February 29 follows | Pending | Not Run |
| DC-TC-016 | Non-leap year | February 28, non-leap year | March 1 follows | Pending | Not Run |
| DC-TC-017 | Morning greeting | Controlled morning time | Configured morning greeting | Pending | Not Run |
| DC-TC-018 | Afternoon greeting | Controlled afternoon time | Configured afternoon greeting | Pending | Not Run |
| DC-TC-019 | Evening greeting | Controlled evening time | Configured evening greeting | Pending | Not Run |
| DC-TC-020 | Light theme | Activate light theme | Light appearance applied | Pending | Not Run |
| DC-TC-021 | Dark theme | Activate dark theme | Dark appearance applied | Pending | Not Run |
| DC-TC-022 | Theme switching | Switch repeatedly | No broken interface | Pending | Not Run |
| DC-TC-023 | Browser refresh | Reload page | Clock initializes with current time | Pending | Not Run |
| DC-TC-024 | Responsive layout | Narrow viewport | Content remains usable | Pending | Not Run |
| DC-TC-025 | Long running display | Keep page open | Clock continues updating | Pending | Not Run |
| DC-TC-026 | Browser tab inactive | Switch to another tab and return | Display updates to current time | Pending | Not Run |
| DC-TC-027 | Browser compatibility | Test supported browsers | Consistent expected behaviour | Pending | Not Run |
| DC-TC-028 | System time change | Change system clock in test environment | Behaviour follows implementation | Pending | Not Run |

Use controlled time or an isolated test clock for boundary tests. Do not wait for real midnight to test rollover.
