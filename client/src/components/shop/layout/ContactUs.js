import React, { Fragment } from "react";
import Layout from "./index";

const ContactUsComponent = () => {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-4 md:px-12">
      <div className="text-2xl md:text-4xl font-semibold text-gray-800 mb-6">
        Contact Us
      </div>
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl">
        <p className="text-gray-600 mb-6 text-center">
          Have questions about organ donation or transplantation? We're here to help.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Our Office</h3>
            <p className="text-gray-600">
              Nandi Stop , Old Ausa Road ,<br />
              Latur 413512
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Direct Contact</h3>
            <p className="text-gray-600">
              Email: akhileshbajpai@gmail.com<br />
              Phone: 9970569306<br />
              Available 24/7 for emergencies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactUs = (props) => {
  return (
    <Fragment>
      <Layout children={<ContactUsComponent />} />
    </Fragment>
  );
};

export default ContactUs;
