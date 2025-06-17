import { BloodUnit } from "@/lib/schemas/blood-units/blood-units.schema"
import { IconCheck, IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

export const getInventoryByBloodGroup = (availableInventory: BloodUnit[], bloodGroup: string) => {
    return availableInventory
        .filter((item) => item.donation?.blood_group === bloodGroup)
        .reduce((total, item) => total + Math.ceil(Math.max(item.quantity / 450, 1)), 0)
}

export const getStatusInfo = (demand: number, available: number) => {
    const difference = available - demand
    const percentage = demand > 0 ? (available / demand) * 100 : 100

    if (percentage >= 100) {
        return {
            status: difference > demand * 0.5 ? "surplus" : "acceptable",
            color: difference > demand * 0.5 ? "green" : "yellow",
            icon: difference > demand * 0.5 ? IconTrendingUp : IconCheck,
            label: difference > demand * 0.5 ? "Surplus" : "Acceptable",
        }
    } else {
        return {
            status: "deficit",
            color: percentage < 50 ? "red" : "orange",
            icon: IconTrendingDown,
            label: percentage < 50 ? "Critical Deficit" : "Low Stock",
        }
    }
}