BEGIN;

ALTER TABLE public.resources
    ADD COLUMN IF NOT EXISTS image_url varchar(1000);

ALTER TABLE public.resources
    ADD COLUMN IF NOT EXISTS hourly_rate numeric(10,2);

DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public' AND table_name = 'resources' AND column_name = 'rent_per_hour'
    ) THEN
        EXECUTE 'UPDATE public.resources SET hourly_rate = rent_per_hour WHERE hourly_rate IS NULL AND rent_per_hour IS NOT NULL';
    END IF;
END $$;

UPDATE public.resources
SET hourly_rate = 0
WHERE hourly_rate IS NULL;

ALTER TABLE public.resources
    ALTER COLUMN hourly_rate SET DEFAULT 0.00,
    ALTER COLUMN hourly_rate SET NOT NULL;

INSERT INTO public.resources (name, type, location, capacity, description, image_url, active, created_at)
SELECT v.name, v.type, v.location, v.capacity, v.description, v.image_url, true, CURRENT_TIMESTAMP
FROM (
    VALUES
        ('Meeting Room 1', 'MEETING_ROOM', 'Floor 1 - East Wing', 8, 'Modern meeting room with a display, video conferencing and whiteboard.', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Meeting Room 2', 'MEETING_ROOM', 'Floor 1 - West Wing', 10, 'Flexible meeting room with a conference table and video call equipment.', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Meeting Room 3', 'MEETING_ROOM', 'Floor 2 - North Wing', 6, 'Small collaboration room for team discussions and interviews.', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Meeting Room 4', 'MEETING_ROOM', 'Floor 2 - South Wing', 12, 'Large meeting room for presentations, workshops and client calls.', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Conference Room A', 'MEETING_ROOM', 'Floor 1', 8, 'Projector and whiteboard for team meetings.', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Board Room', 'MEETING_ROOM', 'Floor 3', 12, 'Executive board room with a large table and video call screen.', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Dell Latitude 5440', 'EQUIPMENT', 'IT Store - Floor 2', 1, 'Dell Latitude laptop with Intel Core i5, 16 GB RAM and 512 GB SSD.', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'),
        ('HP EliteBook 840', 'EQUIPMENT', 'IT Store - Floor 2', 1, 'HP EliteBook laptop for secure mobile work and video meetings.', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'),
        ('Lenovo ThinkPad E14', 'EQUIPMENT', 'IT Store - Floor 2', 1, 'Lenovo ThinkPad laptop with a 14-inch display and business-class keyboard.', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'),
        ('MacBook Pro', 'EQUIPMENT', 'Creative Studio', 1, 'Apple MacBook Pro for design, editing and development work.', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8'),
        ('Epson Projector', 'EQUIPMENT', 'AV Store - Floor 1', 1, 'Portable Epson projector with HDMI and wireless presentation support.', 'https://images.unsplash.com/photo-1478720568477-152d9b164e26'),
        ('Canon Printer', 'EQUIPMENT', 'Print Station - Floor 2', 1, 'Canon multifunction printer with color printing and scanning.', 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338'),
        ('Logitech Conference Camera', 'EQUIPMENT', 'AV Store - Floor 1', 1, 'Logitech conference camera for room video calls and webinars.', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32'),
        ('Wireless Microphone', 'EQUIPMENT', 'AV Store - Floor 1', 1, 'Wireless handheld microphone for presentations and events.', 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc'),
        ('Whiteboard', 'EQUIPMENT', 'Storage - Floor 1', 1, 'Large mobile whiteboard for brainstorming and workshops.', 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655'),
        ('Focus Desk 1', 'DESK', 'Floor 2 - Quiet Zone', 1, 'Quiet single-person desk by the window.', 'https://images.unsplash.com/photo-1497215842964-222b430dc094'),
        ('Focus Desk 2', 'DESK', 'Floor 2 - Quiet Zone', 1, 'Standing desk near the plants for focused work.', 'https://images.unsplash.com/photo-1497215842964-222b430dc094'),
        ('Hot Desk 1', 'DESK', 'Floor 2 - Shared Area', 1, 'Flexible shared desk near the kitchen.', 'https://images.unsplash.com/photo-1497215842964-222b430dc094'),
        ('Hot Desk 2', 'DESK', 'Floor 2 - Shared Area', 1, 'Flexible shared desk with monitor and docking station.', 'https://images.unsplash.com/photo-1497215842964-222b430dc094'),
        ('Company Van', 'VEHICLE', 'Parking B', 8, 'Company van for team travel, deliveries and site visits.', 'https://images.unsplash.com/photo-1523676064391-9c0142e2734c'),
        ('Company Car', 'VEHICLE', 'Parking A', 5, 'Company vehicle for client visits and business travel.', 'https://images.unsplash.com/photo-1502877338535-766e1452684a')
) AS v(name, type, location, capacity, description, image_url)
WHERE NOT EXISTS (
    SELECT 1
    FROM public.resources r
    WHERE lower(btrim(r.name)) = lower(btrim(v.name))
);

UPDATE public.resources r
SET image_url = v.image_url
FROM (
    VALUES
        ('Meeting Room 1', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Meeting Room 2', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Meeting Room 3', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Meeting Room 4', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Conference Room A', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Board Room', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'),
        ('Dell Latitude 5440', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'),
        ('HP EliteBook 840', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'),
        ('Lenovo ThinkPad E14', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'),
        ('MacBook Pro', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8'),
        ('Epson Projector', 'https://images.unsplash.com/photo-1478720568477-152d9b164e26'),
        ('Canon Printer', 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338'),
        ('Logitech Conference Camera', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32'),
        ('Wireless Microphone', 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc'),
        ('Whiteboard', 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655'),
        ('Focus Desk 1', 'https://images.unsplash.com/photo-1497215842964-222b430dc094'),
        ('Focus Desk 2', 'https://images.unsplash.com/photo-1497215842964-222b430dc094'),
        ('Hot Desk 1', 'https://images.unsplash.com/photo-1497215842964-222b430dc094'),
        ('Hot Desk 2', 'https://images.unsplash.com/photo-1497215842964-222b430dc094'),
        ('Company Van', 'https://images.unsplash.com/photo-1523676064391-9c0142e2734c'),
        ('Company Car', 'https://images.unsplash.com/photo-1502877338535-766e1452684a')
) AS v(name, image_url)
WHERE lower(btrim(r.name)) = lower(btrim(v.name))
  AND (r.image_url IS NULL OR btrim(r.image_url) = '');

UPDATE public.resources
SET image_url = CASE
    WHEN lower(name) LIKE '%laptop%' OR lower(name) LIKE '%laptop cart%' THEN 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'
    WHEN lower(name) LIKE '%projector%' THEN 'https://images.unsplash.com/photo-1478720568477-152d9b164e26'
    WHEN lower(name) LIKE '%camera%' THEN 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32'
    WHEN lower(name) LIKE '%printer%' THEN 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338'
    WHEN lower(name) LIKE '%microphone%' THEN 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc'
    WHEN lower(name) LIKE '%whiteboard%' THEN 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655'
    WHEN type = 'MEETING_ROOM' THEN 'https://images.unsplash.com/photo-1497366811353-6870744d04b2'
    WHEN type = 'DESK' THEN 'https://images.unsplash.com/photo-1497215842964-222b430dc094'
    WHEN type = 'VEHICLE' THEN 'https://images.unsplash.com/photo-1502877338535-766e1452684a'
    ELSE 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32'
END
WHERE image_url IS NULL OR btrim(image_url) = '';

COMMIT;
