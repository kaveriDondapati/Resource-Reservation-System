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
