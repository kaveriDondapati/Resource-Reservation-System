\c resource_db
SELECT COALESCE(string_agg(id::text, ','), '') AS retired_ids
FROM public.resources
WHERE lower(btrim(name)) IN ('hot desk 3', 'laptop cart')
\gset

\c reservation_db
SELECT count(*) AS associated_reservation_count
FROM public.reservations
WHERE resource_id IN (
    SELECT unnest(string_to_array(:'retired_ids', ',')::bigint[])
);
