import React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';

const steps = [
  'Registration Page',
  'Wedding Details Page',
  'Plan Generator Page',
  'Payment or Confirmation Page'
];

const services = [
  { label: 'Decoration' },
  { label: 'Catering' },
  { label: 'Photography' },
  { label: 'Music & DJ' },
  { label: 'Invitation Design' },
];

function Steps() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  // ✅ Form data to preserve user input across steps
  const [formData, setFormData] = React.useState({
    brideName: '',
    groomName: '',
    contact: '',
    email: '',
    date: '',
    city: '',
    guests: '',
    budget: '',
    theme: '',
    services: 'Decoration',
    plan: '',
  });

  // ✅ Common change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const isStepOptional = (step) => step === 1;
  const isStepSkipped = (step) => skipped.has(step);

  // ✅ Modified handleNext – saves data on final step
  const handleNext = async () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    // ✅ When it's the last step, save data to JSON server
    if (activeStep === steps.length - 1) {
      try {
        const res = await fetch("http://localhost:5000/clients", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          alert("✅ Client details saved successfully!");
        } else {
          alert("❌ Error saving client details.");
        }
      } catch (err) {
        console.error(err);
        alert("⚠️ Server error! Check if JSON Server is running.");
      }
    }

    setActiveStep((prev) => prev + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleSkip = () => {
    if (!isStepOptional(activeStep)) throw new Error("Can't skip a non-optional step.");
    setActiveStep((prev) => prev + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };
  const handleReset = () => setActiveStep(0);

  const renderStepArrayContent = (stepCount) => {
    switch (stepCount) {
      case 0:
        return (
          <div>
            <h2>Personal Details</h2>
            <TextField fullWidth margin="normal" label="Bride Name" name="brideName" value={formData.brideName} onChange={handleChange} variant="standard" />
            <TextField fullWidth margin="normal" label="Groom Name" name="groomName" value={formData.groomName} onChange={handleChange} variant="standard" />
            <TextField fullWidth margin="normal" label="Contact Number" name="contact" value={formData.contact} onChange={handleChange} variant="standard" />
            <TextField fullWidth margin="normal" label="Email" name="email" value={formData.email} onChange={handleChange} variant="standard" />
            <TextField fullWidth margin="normal" label="Wedding Date" name="date" value={formData.date} onChange={handleChange} variant="standard" />
            <TextField fullWidth margin="normal" label="City / Venue Location" name="city" value={formData.city} onChange={handleChange} variant="standard" />
          </div>
        );
      case 1:
        return (
          <div>
            <h2>Wedding Details</h2>
            <TextField fullWidth margin="normal" label="Number of Guests" name="guests" value={formData.guests} onChange={handleChange} variant="standard" />
            <TextField fullWidth margin="normal" label="Budget Range" name="budget" value={formData.budget} onChange={handleChange} variant="standard" />
            <TextField fullWidth margin="normal" label="Theme Selection (e.g., Royal, Beach, Traditional, etc.)" name="theme" value={formData.theme} onChange={handleChange} variant="standard" />
            <TextField
              fullWidth
              margin="normal"
              select
              label="Services Needed"
              name="services"
              value={formData.services}
              onChange={handleChange}
              helperText="Please select your services"
              variant="standard"
            >
              {services.map((option) => (
                <MenuItem key={option.label} value={option.label}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>
          </div>
        );
      case 2:
        return (
          <div>
            <h2>Plan Details</h2>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Display a customized wedding plan summary"
              name="plan"
              value={formData.plan}
              onChange={handleChange}
              variant="standard"
            />
          </div>
        );
      case 3:
        return (
          <div>
            <h2>Payment or Confirmation</h2>
            <TextField
              fullWidth
              disabled
              label="Confirmation Page"
              defaultValue="Thank you! Your wedding plan has been submitted successfully."
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url("https://media.istockphoto.com/id/1432006164/photo/guitar-man-wedding-and-live-music-performance-by-jazz-singer-happy-artist-and-acoustic-band.jpg?s=612x612&w=0&k=20&c=UQU8D4YIS-tZXA-R6cqLkEg1k3dipzNdgGlJ8lxNmYo=")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        margin: 0,
        padding: 0,
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: -1,
      }}
    >
      <Box
        sx={{
          width: { xs: '90%', sm: '70%', md: '50%' },
          height: { xs: 'auto', md: '80vh' },
          backgroundColor: 'rgba(255, 255, 255, 0.92)',
          borderRadius: 4,
          padding: 4,
          boxShadow: 6,
          textAlign: 'center',
          overflowY: 'auto',
        }}
      >
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = <Typography variant="caption">Optional</Typography>;
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>

        <Box sx={{ mt: 3, flex: 1 }}>
          {activeStep === steps.length ? (
            <React.Fragment>
              <Typography sx={{ mt: 2, mb: 1 }}>
                All steps completed - you're finished!
              </Typography>
              <Button onClick={handleReset} variant="contained" color="success">
                Reset
              </Button>
            </React.Fragment>
          ) : (
            <React.Fragment>
              {renderStepArrayContent(activeStep)}
              <Box sx={{ display: 'flex', flexDirection: 'row', pt: 3 }}>
                <Button
                  color="inherit"
                  disabled={activeStep === 0}
                  onClick={handleBack}
                  sx={{ mr: 1 }}
                >
                  Back
                </Button>
                <Box sx={{ flex: '1 1 auto' }} />
                {isStepOptional(activeStep) && (
                  <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                    Skip
                  </Button>
                )}
                <Button
                  onClick={handleNext}
                  variant="contained"
                  color={activeStep === steps.length - 1 ? 'success' : 'primary'}
                >
                  {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                </Button>
              </Box>
            </React.Fragment>
          )}
        </Box>
      </Box>
    </div>
  );
}

export default Steps;
