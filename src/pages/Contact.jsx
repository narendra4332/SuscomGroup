import React from "react";
import HeroCta from "./Contact/HeroCta";
import ContactForm from "./Contact/ContactForm";
import OfficeSection from "./Contact/OfficeSection";

const Contact = () => {
  const indiaOffices = [
    {
      office: {
        name: "BHOPAL (M.P.)",
        address:
          "OFFICE: 122-A, B NEAR D-MART, SAGAR HIGH STREET, AYODHYA BYPASS ROAD, BHOPAL (M.P.)",
      },
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.897!2d77.41234!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c41bb!2sSagar+High+St!5e0!3m2!1sen!2sin!4v1696900000000",
      people: [
        {
          name: "MRS. SUSHMA BHUSHAN",
          role: "Director - Finance",
          phone: "+919271082118",
        },
        {
          name: "MRS. KARISHMA RAIKWAR",
          role: "Accounts & HR Manager",
          phone: "+919165025752",
        },
      ],
    },
    {
      office: {
        name: "BHOPAL (M.P.)",
        address:
          "OFFICE: 122-A, B NEAR D-MART, SAGAR HIGH STREET, AYODHYA BYPASS ROAD, BHOPAL (M.P.)",
      },
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.897!2d77.41234!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c41bb!2sSagar+High+St!5e0!3m2!1sen!2sin!4v1696900000000",
      people: [
        {
          name: "MRS. SUSHMA BHUSHAN",
          role: "Director - Finance",
          phone: "+919271082118",
        },
        {
          name: "MRS. KARISHMA RAIKWAR",
          role: "Accounts & HR Manager",
          phone: "+919165025752",
        },
      ],
    },
    {
      office: {
        name: "BHOPAL (M.P.)",
        address:
          "OFFICE: 122-A, B NEAR D-MART, SAGAR HIGH STREET, AYODHYA BYPASS ROAD, BHOPAL (M.P.)",
      },
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.897!2d77.41234!3d23.2599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c41bb!2sSagar+High+St!5e0!3m2!1sen!2sin!4v1696900000000",
      people: [
        {
          name: "MRS. SUSHMA BHUSHAN",
          role: "Director - Finance",
          phone: "+919271082118",
        },
        {
          name: "MRS. KARISHMA RAIKWAR",
          role: "Accounts & HR Manager",
          phone: "+919165025752",
        },
      ],
    },
    // Add other offices here
  ];
  return (
    <div>
      <HeroCta />
      <ContactForm />
      <OfficeSection country="India" offices={indiaOffices} />
    </div>
  );
};

export default Contact;
