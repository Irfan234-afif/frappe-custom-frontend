import { FrappeApp } from "frappe-js-sdk";

export const frappe = new FrappeApp('', {
    useToken: false,
    type: "Bearer"
})
