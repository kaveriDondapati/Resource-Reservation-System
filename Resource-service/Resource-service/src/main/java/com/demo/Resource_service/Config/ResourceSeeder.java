package com.demo.Resource_service.Config;

import com.demo.Resource_service.Entity.BookableResource;
import com.demo.Resource_service.Entity.ResourceType;
import com.demo.Resource_service.Repository.ResourceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class ResourceSeeder implements CommandLineRunner {

    private final ResourceRepository resourceRepository;

    @Value("${app.seed-resources:true}")
    private boolean seedResources;

    @Override
    @Transactional
    public void run(String... args) {
        removeRetiredResources();
        setDefaultHourlyRateForExistingResources();
        if (!seedResources) {
            return;
        }
        save("Conference Room A", ResourceType.MEETING_ROOM, "Floor 1", 8, "Projector and whiteboard", "https://images.unsplash.com/photo-1497366811353-6870744d04b2");
        save("Board Room", ResourceType.MEETING_ROOM, "Floor 3", 12, "Large table with a video call screen", "https://images.unsplash.com/photo-1497366811353-6870744d04b2");
        save("Huddle Room", ResourceType.MEETING_ROOM, "Floor 1", 4, "Small room for a quick meeting", "https://images.unsplash.com/photo-1497366811353-6870744d04b2");
        save("Training Room", ResourceType.MEETING_ROOM, "Floor 4", 20, "Classroom layout with a whiteboard wall", "https://images.unsplash.com/photo-1497366811353-6870744d04b2");
        save("Focus Desk 1", ResourceType.DESK, "Floor 2", 1, "Quiet desk by the window", "https://images.unsplash.com/photo-1497215842964-222b430dc094");
        save("Focus Desk 2", ResourceType.DESK, "Floor 2", 1, "Standing desk near the plants", "https://images.unsplash.com/photo-1497215842964-222b430dc094");
        save("Quiet Desk 4", ResourceType.DESK, "Floor 5", 1, "Away from the hallway", "https://images.unsplash.com/photo-1497215842964-222b430dc094");
        save("Projector Kit", ResourceType.EQUIPMENT, "Storage", 1, "Portable projector and screen", "https://images.unsplash.com/photo-1478720568477-152d9b164e26");
        save("Camera Kit", ResourceType.EQUIPMENT, "Studio", 1, "Tripod and conference camera", "https://images.unsplash.com/photo-1516035069371-29a1b244cc32");
        save("Company Van", ResourceType.VEHICLE, "Parking B", 4, "City travel", "https://images.unsplash.com/photo-1502877338535-766e1452684a");
        save("Pool Car", ResourceType.VEHICLE, "Parking A", 5, "Day trips out of the office", "https://images.unsplash.com/photo-1502877338535-766e1452684a");
        save("Cargo Bike", ResourceType.VEHICLE, "Bike rack", 1, "Short deliveries nearby", "https://images.unsplash.com/photo-1558981806-ec527fa84c39");
        save("Meeting Room 1", ResourceType.MEETING_ROOM, "Floor 1 - East Wing", 8, "Modern meeting room with a display, video conferencing and whiteboard.", "https://images.unsplash.com/photo-1497366811353-6870744d04b2");
        save("Meeting Room 2", ResourceType.MEETING_ROOM, "Floor 1 - West Wing", 10, "Flexible meeting room with a conference table and video call equipment.", "https://images.unsplash.com/photo-1497366811353-6870744d04b2");
        save("Meeting Room 3", ResourceType.MEETING_ROOM, "Floor 2 - North Wing", 6, "Small collaboration room for team discussions and interviews.", "https://images.unsplash.com/photo-1497366811353-6870744d04b2");
        save("Meeting Room 4", ResourceType.MEETING_ROOM, "Floor 2 - South Wing", 12, "Large meeting room for presentations, workshops and client calls.", "https://images.unsplash.com/photo-1497366811353-6870744d04b2");
        save("Dell Latitude 5440", ResourceType.EQUIPMENT, "IT Store - Floor 2", 1, "Dell Latitude laptop with Intel Core i5, 16 GB RAM and 512 GB SSD.", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853");
        save("HP EliteBook 840", ResourceType.EQUIPMENT, "IT Store - Floor 2", 1, "HP EliteBook laptop for secure mobile work and video meetings.", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853");
        save("Lenovo ThinkPad E14", ResourceType.EQUIPMENT, "IT Store - Floor 2", 1, "Lenovo ThinkPad laptop with a 14-inch display and business-class keyboard.", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853");
        save("MacBook Pro", ResourceType.EQUIPMENT, "Creative Studio", 1, "Apple MacBook Pro for design, editing and development work.", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8");
        save("Epson Projector", ResourceType.EQUIPMENT, "AV Store - Floor 1", 1, "Portable Epson projector with HDMI and wireless presentation support.", "https://images.unsplash.com/photo-1478720568477-152d9b164e26");
        save("Canon Printer", ResourceType.EQUIPMENT, "Print Station - Floor 2", 1, "Canon multifunction printer with color printing and scanning.", "https://images.unsplash.com/photo-1586075010923-2dd4570fb338");
        save("Logitech Conference Camera", ResourceType.EQUIPMENT, "AV Store - Floor 1", 1, "Logitech conference camera for room video calls and webinars.", "https://images.unsplash.com/photo-1516035069371-29a1b244cc32");
        save("Wireless Microphone", ResourceType.EQUIPMENT, "AV Store - Floor 1", 1, "Wireless handheld microphone for presentations and events.", "https://images.unsplash.com/photo-1590602847861-f357a9332bbc");
        save("Whiteboard", ResourceType.EQUIPMENT, "Storage - Floor 1", 1, "Large mobile whiteboard for brainstorming and workshops.", "https://images.unsplash.com/photo-1524178232363-1fb2b075b655");
        save("Hot Desk 1", ResourceType.DESK, "Floor 2 - Shared Area", 1, "Flexible shared desk near the kitchen.", "https://images.unsplash.com/photo-1497215842964-222b430dc094");
        save("Hot Desk 2", ResourceType.DESK, "Floor 2 - Shared Area", 1, "Flexible shared desk with monitor and docking station.", "https://images.unsplash.com/photo-1497215842964-222b430dc094");
        save("Company Car", ResourceType.VEHICLE, "Parking A", 5, "Company vehicle for client visits and business travel.", "https://images.unsplash.com/photo-1502877338535-766e1452684a");
    }

    private void save(String name, ResourceType type, String location, int capacity, String description, String imageUrl) {
        if (resourceRepository.existsByName(name)) {
            resourceRepository.findByName(name).ifPresent(resource -> {
                if (resource.getImageUrl() == null || resource.getImageUrl().isBlank()) {
                    resource.setImageUrl(imageUrl);
                    resourceRepository.save(resource);
                }
            });
            return;
        }
        BookableResource resource = new BookableResource();
        resource.setName(name);
        resource.setType(type);
        resource.setLocation(location);
        resource.setCapacity(capacity);
        resource.setDescription(description);
        resource.setImageUrl(imageUrl);
        resource.setActive(true);
        resourceRepository.save(resource);
    }

    private void removeRetiredResources() {
        resourceRepository.deleteByNameIgnoreCase("Hot Desk 3");
        resourceRepository.deleteByNameIgnoreCase("Laptop Cart");
    }

    private void setDefaultHourlyRateForExistingResources() {
        java.util.List<BookableResource> missingRate = resourceRepository.findAll().stream()
                .filter(resource -> resource.getHourlyRate() == null)
                .peek(resource -> resource.setHourlyRate(java.math.BigDecimal.ZERO))
                .toList();
        resourceRepository.saveAll(missingRate);
    }
}
