import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import Tooltip from '@mui/material/Tooltip';


function Header() {
  const content = "Dream Day Organizers is a creative and dedicated wedding management team committed to turning every couple’s dream wedding into a beautiful reality. Our team specializes in planning, organizing, and executing flawless wedding events that reflect the unique style and personality of each couple."
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ ml: 2 }}
            >
              <img style={{ width: "50px" }} src="https://dcassetcdn.com/design_img/1449491/174195/174195_7393073_1449491_11bf37de_image.jpg" alt="" />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Link to={"/"} style={{ textDecoration: "none", color: "white", fontSize: "50px", }}> Dream Day Organizers</Link>
            </Typography>
            <Tooltip title={content}> <Button color="inherit">About Us</Button></Tooltip>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  )
}

export default Header
