
import { GeneralNavConfig } from "@/types/components/nav"

export const navs: GeneralNavConfig[] = [
    {
        group: "GENERAL",
        routes: [
            {
                key: "shift",
                name: "general/shift",
                params: {},
                label: "Shift",
                iconName: "alarm",
                
            }
        ],
    },
    // {
    //     group: "ORDERS",
    //     routes: [
    //         {
    //             key: "orders/create",
    //             name: "orders/create",
    //             params: {},
    //             label: "Create Orders",
    //             iconName: "create",
                
    //         },
    //         {
    //             key: "orders/manage",
    //             name: "orders/manage",
    //             params: {},
    //             label: "Orders Management",
    //             iconName: "reader",
    //         },
    //         {
    //             key: "orders/transactions",
    //             name: "orders/transactions",
    //             params: {},
    //             label: "Orders Transactions",
    //             iconName: "receipt",
    //         },
    //     ],
    // },
    // {
    //     group: "PRODUCTS",
    //     routes: [
    //         {
    //             key: "products/manage",
    //             name: "products/manage",
    //             params: {},
    //             label: "Products Management",
    //             iconName: "pricetags",
    //         }
    //     ],
    // },
    // {
    //     group: "INVENTORY",
    //     routes: [
    //         {
    //             key: "inventory/manage",
    //             name: "inventory/manage",
    //             params: {},
    //             label: "Inventory Management",
    //             iconName: "file-tray",
                
    //         }
    //     ],
    // },
    // {
    //     group: "SETTINGS",
    //     routes: [
    //         {
    //             key: "settings/account",
    //             name: "settings/account",
    //             params: {},
    //             label: "Account",
    //             iconName: "box",
                
    //         },
    //         {
    //             key: "settings/system",
    //             name: "settings/system",
    //             params: {},
    //             label: "System",
    //             iconName: "box",
                
    //         }
    //     ],
    // },
]