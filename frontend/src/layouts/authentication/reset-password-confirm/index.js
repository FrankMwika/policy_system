// @mui material components
import Card from "@mui/material/Card";

// react-router-dom components
import { Link } from "react-router-dom";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";

// Authentication layout components
import CoverLayout from "layouts/authentication/components/CoverLayout";

// Images
import bgImage from "assets/images/bg-reset-cover.jpeg";

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux'
import Spinner from "layouts/components/Spinner";
import { resetPasswordConfirm } from "features/auth/authSlice";

const ResetPasswordConfirm = () => {

  const { uid, token } = useParams()
  const [formData, setFormData] = useState({
    "new_password": "",
    "re_new_password": ""

  })

  const { new_password, re_new_password } = formData;

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { isLoading, isError, isSuccess, message } = useSelector((state) => state.auth)

  const handleChange = (e) => {
    setFormData( (prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }) 
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const userData = {
      uid,
      token,
      new_password,
      re_new_password
    }

    dispatch(resetPasswordConfirm(userData))
  }

  useEffect(() => {
    if (isError) {
        console.log(message);
    }
    if (isSuccess) {
        navigate("/authentication/sign-up")
        console.log("Your password was reset successfully.");
    }


  }, [isError, isSuccess, message, navigate, dispatch])

  return (
    <CoverLayout coverHeight="50vh" image={bgImage}>
      <Card>
        <MDBox
          variant="gradient"
          bgColor="info"
          borderRadius="lg"
          coloredShadow="success"
          mx={2}
          mt={-3}
          py={2}
          mb={1}
          textAlign="center"
        >
          <MDTypography variant="h3" fontWeight="medium" color="white" mt={1}>
            Password Reset Confirmation
          </MDTypography>
          <MDTypography display="block" variant="button" color="white" my={1}>
            {isLoading && <Spinner />}
          </MDTypography>
        </MDBox>
        <MDBox pt={4} pb={3} px={3}>
          <MDBox component="form" role="form">
            <MDBox mb={4}>
              <MDInput type="password" label="New Password" name="new_password" value={new_password} onChange={handleChange} variant="standard" fullWidth />
            </MDBox>
            <MDBox mb={4}>
              <MDInput type="password" label="Confirm New Password" name="re_new_password" value={re_new_password} onChange={handleChange} variant="standard" fullWidth />
            </MDBox>
            <MDBox mt={6} mb={1}>
              <MDButton variant="gradient" color="info" fullWidth onClick={handleSubmit}>
                confirm reset password
              </MDButton>
            </MDBox>
          </MDBox>
          <MDBox mt={3} mb={1} textAlign="center">
            <MDTypography variant="button" color="text">
              Remember your account password?{" "}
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
      </Card>
    </CoverLayout>
  );
}

export default ResetPasswordConfirm;
