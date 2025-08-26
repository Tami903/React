export const updateEquipmentStatus = async (equipmentId, newStatus) => {
    try {
        const response = await fetch(`/api/equipment/${equipmentId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status: newStatus })
        });

        if (!response.ok) {
            throw new Error("Failed to update equipment status");
        }

        return await response.json();
    } catch (error) {
        console.error("Error updating equipment status:", error);
        throw error;
    }
};
