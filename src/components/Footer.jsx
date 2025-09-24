import React from 'react';
import { MdEmail } from "react-icons/md";
import { IoLogoWhatsapp } from "react-icons/io";
import { FaInstagramSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaPhoneSquareAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg text-center text-light p-5">
      <h4>Contact Us</h4>
      <h6 className="mt-4">
        <MdEmail className="fs-4 me-2" />rbuilder@gmail.com</h6>
      <h6>
        <FaPhoneSquareAlt className="fs-4 me-2"/>
        9747843256</h6>
      <br />
      <h5>Connect with Us</h5>
      <div className="d-flex justify-content-center align-items-center">
      <IoLogoWhatsapp className="fs-4 me-3"/>
      <FaInstagramSquare className="fs-4 me-3" />
      <FaLinkedin className="fs-4 me-3" />
      </div>
      <p className="mt-3"> Designed & built with using react</p>
    </div>
  );
};

export default Footer;