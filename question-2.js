let input = [
  {
    "DayOfWeek": ["Sunday"],
    "PreferenceType": "Directly To Contractors"
  }, 
  {
    "PreferencePOC": "us-east-1:1a234997-dabe-4676-8619-9e65f6f88d27",
    "DayOfWeek": ["Thursday", "Friday"],
    "PreferenceType": "Centralized",
  }, 
  {
    "PreferenceType": "Call Center",
    "DayOfWeek": ["Monday", "Tuesday", "Wednesday"],
    "PreferencePOC": "us-east-1:ec10982d-bb87-418e-9110-4084101dffac",
  }
];

/*
Problem Statement:
Transform the input array of preference objects into a flattened array where:
1. Each day of the week gets its own object
2. Each object contains only "DayOfWeek" (as a string, not array) and "PreferenceType"
3. The output should be sorted by day of week in standard week order (Monday-Sunday)
4. Remove any additional properties (like PreferencePOC)

Expected Output:
[
  {
    "DayOfWeek": "Monday",
    "PreferenceType": "Call Center"
  }, 
  {
    "DayOfWeek": "Tuesday",
    "PreferenceType": "Call Center"
  }, 
  {
    "DayOfWeek": "Wednesday",
    "PreferenceType": "Call Center"
  }, 
  {
    "DayOfWeek": "Thursday",
    "PreferenceType": "Centralized"
  }, 
  {
    "DayOfWeek": "Friday",
    "PreferenceType": "Centralized"
  }, 
  {
    "DayOfWeek": "Sunday",
    "PreferenceType": "Directly To Contractors"
  }
]

Note: Saturday is not included in the input, so it should not appear in the output.
*/