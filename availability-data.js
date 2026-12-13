/* EDIT THIS FILE to update availability. It controls both the Availability page
   and the "Reserve your seat" date list on the home page.
   days: "YYYY-MM-DD": "a" available, "l" limited, "b" booked, "c" closed
   closedDays: weekdays closed unless a date is listed (0 = Sunday ... 6 = Saturday) */
window.AVAIL = {
  year: 2027,
  /* Courses clients can choose from. Add any course you teach here. */
  courses: ["BLS Provider", "ACLS", "First Aid CPR AED"],
  closedDays: [0, 6],
  days: {"2027-01-01":"c","2027-01-04":"c","2027-01-05":"c","2027-01-06":"c","2027-01-07":"c","2027-01-08":"c","2027-01-11":"c","2027-01-12":"c","2027-01-13":"c","2027-01-14":"c","2027-01-15":"c","2027-01-21":"l","2027-01-23":"l","2027-01-24":"l","2027-01-26":"l","2027-01-28":"l","2027-01-30":"l"}
};
