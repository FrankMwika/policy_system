// react-router-dom components
import { Link } from "react-router-dom";

// @mui material components
import Card from "@mui/material/Card";
import Checkbox from "@mui/material/Checkbox";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";

// Authentication layout components
import CoverLayout from "layouts/authentication/components/CoverLayout";

// Images
import bgImage from "assets/images/bg-sign-up-cover.jpeg";

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { register, reset } from "features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import Spinner from "layouts/components/Spinner";

const SignUp = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    re_password: "",
  });

  const {first_name, last_name, email, password, re_password} = formData;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {user, isLoading, isError, isSuccess, message} = useSelector( (state) => state.auth )
  
  const handleChange = (e) => {
    setFormData( (prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }) 
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if(password !== re_password){
      console.log("Passwords do not match!");
    } else {
      const userData = {
        first_name,
        last_name,
        email,
        password,
        re_password
      }
      dispatch(register(userData))
    }
  }

  useEffect( () => {
    if (isError) {
      // console.log(message);
    }

    if (isSuccess || user) {
      navigate("/authentication/sign-in")
      console.log("Activation email sent");
    }

    dispatch(reset())

  }, [isError, isSuccess, user, navigate, dispatch])
  
  return (
    <CoverLayout image={bgImage}>
      <Card>
        <MDBox
          variant="gradient"
          bgColor="info"
          borderRadius="lg"
          coloredShadow="success"
          mx={2}
          mt={-3}
          p={3}
          mb={1}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            Join us today
          </MDTypography>
          <MDTypography display="block" variant="button" color="white" my={1}>
            { isLoading && <Spinner /> }
          </MDTypography>
        </MDBox>
        <MDBox pt={2} pb={1 } px={3}>
          <MDBox component="form" role="form">
            <MDBox mb={1}>
              <MDInput type="text" name="first_name" onChange={handleChange} value={first_name} label="First Name" variant="standard" fullWidth required />
            </MDBox>
            <MDBox mb={1}>
              <MDInput type="text" name="last_name" onChange={handleChange} value={last_name} label="Last Name" variant="standard" fullWidth required />
            </MDBox>
            <MDBox mb={1}>
              <MDInput type="email" name="email" onChange={handleChange} value={email} label="Email" variant="standard" fullWidth required />
            </MDBox>
            <MDBox mb={1}>
              <MDInput type="password" name="password" onChange={handleChange} value={password} label="Password" variant="standard" fullWidth required />
            </MDBox>
            <MDBox mb={1}>
              <MDInput type="password" name="re_password" onChange={handleChange} value={re_password} label="Retype Password" variant="standard" fullWidth required />
            </MDBox>
            <MDBox display="flex" alignItems="center" ml={-1}>
              <Checkbox />
              <MDTypography
                variant="button"
                fontWeight="regular"
                color="text"
                sx={{ cursor: "pointer", userSelect: "none", ml: -1 }}
              >
                &nbsp;&nbsp;I agree the&nbsp;
              </MDTypography>
              <MDTypography
                component="a"
                href="#"
                variant="button"
                fontWeight="bold"
                color="info"
                textGradient
              >
                Terms and Conditions
              </MDTypography>
            </MDBox>
            <MDBox mt={4} mb={1}>
              <MDButton variant="gradient" color="info" fullWidth onClick={handleSubmit}>
                sign up
              </MDButton>
            </MDBox>
            <MDBox mt={3} mb={1} textAlign="center">
              <MDTypography variant="button" color="text">
                Already have an account?{" "}
                <MDTypography
                  component={Link}
                  to="/authentication/sign-in"
                  variant="button"
                  color="info"
                  fontWeight="medium"
                  textGradient
                >
                  Sign In
                </MDTypography>
              </MDTypography>
            </MDBox>
          </MDBox>
        </MDBox>
      </Card>
    </CoverLayout>
  );
};

export default SignUp;