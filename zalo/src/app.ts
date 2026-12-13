// ZaUI stylesheet
import "zmp-ui/zaui.css"
// The app's own styles
import "./css/app.css"

import React from "react"
import { createRoot } from "react-dom/client"

import Layout from "./components/layout"

// Expose app configuration
import appConfig from "../app-config.json"

if (!window.APP_CONFIG) window.APP_CONFIG = appConfig as any

const root = createRoot(document.getElementById("app")!)
root.render(React.createElement(Layout))
