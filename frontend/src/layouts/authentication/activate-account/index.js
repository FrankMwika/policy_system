// @mui material components
import Card from "@mui/material/Card";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";

// Authentication layout components
import CoverLayout from "layouts/authentication/components/CoverLayout";

// Images
import bgImage from "assets/images/bg-reset-cover.jpeg";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { activate, reset } from "features/auth/authSlice";
import { useNavigate, useParams } from "react-router-dom";
import Spinner from "layouts/components/Spinner";

const ActivateAccount = () => {

  const {uid, token} = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { isLoading, isError, isSuccess, message } = useSelector((state) => state.auth)

  const handleSubmit = (e) => {
    e.preventDefault()

    const userData = {
      uid,
      token
    }
    dispatch(activate(userData))
    console.log("Your account has been activated!");
    
  }

  useEffect(() => {
    if (isError) {
      // console.log(message);
    }

    if (isSuccess) {
      navigate("/authentication/sign-in")
    }
    dispatch(reset())
  }, [isError, isSuccess, navigate, dispatch])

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
            Account Activation
          </MDTypography>
          <MDTypography display="block" variant="button" color="white" my={1}>
            { isLoading && <Spinner /> }
          </MDTypography>
        </MDBox>
        <MDBox pt={4} pb={3} px={3}>
          <MDBox component="form" role="form">
            <MDBox mt={6} mb={1}>
              <MDButton variant="gradient" color="info" fullWidth onClick={handleSubmit}>
                activate account
              </MDButton>
            </MDBox>
          </MDBox>
        </MDBox>
      </Card>
    </CoverLayout>
  );
}

export default ActivateAccount;
