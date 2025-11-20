export const protocol = 'http://'
export const host = "127.0.0.1:8000";
export const version = 'V 1.0.0'
export const app_url = protocol + host

export const project_token = 'budgetbuddy_token'
export const user_id = localStorage.getItem(project_token) ? JSON.parse(localStorage.getItem(project_token)).token : ""
