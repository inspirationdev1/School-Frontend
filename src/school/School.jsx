// import * as React from "react";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { baseUrl } from "../environment";
import {
  Box,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Collapse,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";

import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const drawerWidth = 240;

export default function School() {
  const { user } = React.useContext(AuthContext);
  const [appsettings, setAppsettings] = useState([]);
  const [selectedAppsetting, setSelectedAppsetting] = useState(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [open, setOpen] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState({});

  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = (label) => {
    setOpenMenu((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const handleNavigation = (link) => {
    navigate(link);
    if (isMobile) setOpen(false);
  };

  const navArr = [
    {
      label: "Dashboard",
      icon: DashboardIcon,
      link: "/school",
    },
    {
      label: "Academics",
      icon: MenuBookIcon,
      children: [
        { label: "Class", link: "/school/class" },
        { label: "Section", link: "/school/section" },
        { label: "Subjects", link: "/school/subject" },
        { label: "Class Subject", link: "/school/classsubject" },
        { label: "Departments", link: "/school/department" },
        { label: "Periods", link: "/school/period" },
        { label: "Schedule", link: "/school/periods" },
        { label: "Attendee", link: "/school/attendee" },
        { label: "Notice", link: "/school/notice" },
      ],
    },
    {
      label: "Students",
      icon: GroupIcon,
      children: [
        { label: "Students", link: "/school/students" },
        { label: "Parents", link: "/school/parents" },
        // { label: "Attendee", link: "/school/attendance" },

        { label: "Bonafide Cert", link: "/school/bonafidecertificate" },
        { label: "Transfer Cert", link: "/school/transfercertificate" },
        { label: "Caste Cert", link: "/school/castecertificate" },
        { label: "Progress Card Remarks", link: "/school/progresscards" },
        { label: "Enquiry form", link: "/school/enquiry" },
        { label: "Promote Students", link: "/school/promotestudent" },
        { label: "Reports", link: "/school/studentreports" },
      ],
    },
    {
      label: "Fees",
      icon: FormatListNumberedIcon,
      children: [
        { label: "Fee Types", link: "/school/feestype" },
        { label: "Fee Structure", link: "/school/feestructure" },
        { label: "Fee Invoice", link: "/school/salesinvoice" },
        { label: "Receipts", link: "/school/receipt" },
      ],
    },
    {
      label: "Exam",
      icon: MenuBookIcon,
      children: [
        { label: "Examinations", link: "/school/examinations" },
        { label: "Questionpapers", link: "/school/questionpapers" },
        { label: "Marksheets", link: "/school/marksheet" },
        { label: "Grades", link: "/school/grades" },
        { label: "Reports", link: "/school/schoolreports" },
      ],
    },
    {
      label: "Staffs",
      icon: GroupIcon,
      children: [
        { label: "Teachers", link: "/school/teachers" },
        { label: "Staff", link: "/school/employees" },
        { label: "Reports", link: "/school/staffreports" },
      ],
    },
    {
      label: "Finance",
      icon: MenuBookIcon,
      children: [
        { label: "Tax Rates", link: "/school/taxrates" },
        { label: "Expense Type", link: "/school/expensetype" },
        { label: "Expenses", link: "/school/expense" },
        { label: "Payments", link: "/school/payment" },
        { label: "Journal Voucher", link: "/school/journalvoucher" },
        { label: "Reports", link: "/school/financereports" },
        { label: "Account Level", link: "/school/accountlevel" },
        { label: "Account Ledger", link: "/school/accountledger" },
        { label: "Account Setup", link: "/school/accountsetup" },
      ],
    },
    {
      label: "Inventory",
      icon: MenuBookIcon,
      children: [
        { label: "Item Type", link: "/school/itemtypes" },
        { label: "Item Group", link: "/school/itemgroup" },
        { label: "Item Master", link: "/school/item" },
        { label: "Supplier Master", link: "/school/supplier" },
        { label: "Opening Stock", link: "/school/openingstock" },
        { label: "Purchase Invoice", link: "/school/purchaseinvoice" },
        { label: "Stock Issue", link: "/school/stockissue" },
        { label: "Warehouse", link: "/school/warehouse" },
        { label: "Inventory Reports", link: "/school/inventoryreports" },
      ],
    },
    {
      label: "Permissions",
      icon: GroupIcon,
      children: [
        { label: "Menu", link: "/school/menu" },
        { label: "Role", link: "/school/role" },
        { label: "Screen", link: "/school/screen" },
        { label: "Users", link: "/school/users" },
      ],
    },
    {
      label: "Settings",
      icon: GroupIcon,
      children: [
        { label: "Number Seq", link: "/school/numberseq" },
        { label: "App Settings", link: "/school/appsetting" },
        { label: "General Master", link: "/school/generalmaster" },
        { label: "Upload Data", link: "/school/uploaddata" },
        { label: "Delete Data", link: "/school/deletedata" },
        { label: "Send Whatsapp", link: "/school/sendwhatsapp" },
        { label: "Working Days", link: "/school/workingdays" },
      ],
    },

    {
      label: "Logout",
      icon: LogoutIcon,
      link: "/logout",
    },
  ];

  useEffect(() => {
    fetchAppsettings();
  }, []);

  const fetchAppsettings = () => {
    axios
      .get(`${baseUrl}/appsetting/fetch-all`)
      .then((resp) => {
        console.log("Fetching data in  Casting Calls  admin.", resp);
        setAppsettings(resp.data.data);
        const id = resp.data.data[0]._id;
        setSelectedAppsetting(resp.data.data[0]);
        console.log("selectedAppseting", selectedAppsetting);
      })
      .catch((e) => {
        console.log("Error in fetching casting calls admin data", e);
      });
  };

  // ✅ Drawer Content
  const drawerContent = (
    <Box>
      <Toolbar />
      <Divider />

      <List>
        {navArr.map((item, index) => {
          const Icon = item.icon;
          const hasChildren = !!item.children;
          const isActive = location.pathname === item.link;

          return (
            <React.Fragment key={index}>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() =>
                    hasChildren
                      ? toggleMenu(item.label)
                      : handleNavigation(item.link)
                  }
                  sx={{
                    backgroundColor: isActive
                      ? "rgba(0,0,0,0.08)"
                      : "transparent",
                  }}
                >
                  <ListItemIcon>
                    <Icon />
                  </ListItemIcon>

                  <ListItemText primary={item.label} />

                  {hasChildren &&
                    (openMenu[item.label] ? <ExpandLess /> : <ExpandMore />)}
                </ListItemButton>
              </ListItem>

              {/* Children */}
              {hasChildren && (
                <Collapse
                  in={openMenu[item.label]}
                  timeout="auto"
                  unmountOnExit
                >
                  <List disablePadding>
                    {item.children.map((child, i) => {
                      const isChildActive = location.pathname === child.link;

                      return (
                        <ListItemButton
                          key={i}
                          sx={{
                            pl: 6,
                            backgroundColor: isChildActive
                              ? "rgba(0,0,0,0.08)"
                              : "transparent",
                          }}
                          onClick={() => handleNavigation(child.link)}
                        >
                          <ListItemText primary={child.label} />
                        </ListItemButton>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* ✅ AppBar */}
      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar sx={{ position: "relative" }}>
          {/* LEFT */}
          <IconButton color="inherit" onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>

          {/* CENTER TITLE */}
          {/* <Typography
            variant="h6"
            sx={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              maxWidth: { xs: "60%", md: "80%" },
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {isMobile ? "SMS" : "School Management System"}
          </Typography> */}

          {/* CENTER LOGO + TITLE */}
          <Box
            sx={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 1,
              maxWidth: { xs: "70%", md: "80%" },
            }}
          >
            {/* Title */}
            <Typography
              variant="h6"
              sx={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                fontSize: { xs: 16, md: 20 },
              }}
            >
              {isMobile ? "SMS" : "School Management System"}
            </Typography>
            {/* Logo */}
            <Box
              component="img"
              src={selectedAppsetting?.toolbar_image || "/logo.png"}
              alt="School Logo"
              sx={{
                width: { xs: 100, md: 350 },
                height: { xs: 100, md: 150 },
                objectFit: "contain",
              }}
            />

            {/* Title */}
            {/* <Typography
              variant="h6"
              sx={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                fontSize: { xs: 16, md: 20 },
              }}
            >
              {isMobile ? "SMS" : "School Management System"}
            </Typography> */}
          </Box>

          {/* RIGHT */}
          <Box
            sx={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <AccountCircleIcon />

            <Typography
              sx={{
                maxWidth: { xs: 80, sm: 120 },
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user?.owner_name}
            </Typography>

            <Typography
              sx={{
                display: { xs: "none", md: "block" },
                fontSize: 12,
              }}
            >
              UDISE: {selectedAppsetting?.udise_no}
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      {/* ✅ Drawer */}
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={isMobile ? open : true}
        onClose={() => setOpen(false)}
        sx={{
          width: drawerWidth,
          "& .MuiDrawer-paper": { width: drawerWidth },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* ✅ Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          width: { md: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
