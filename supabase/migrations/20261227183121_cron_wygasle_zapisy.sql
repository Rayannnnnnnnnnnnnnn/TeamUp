-- Zadania uruchamiane upływem czasu (tabela ARCH-3). Cron tylko woła endpoint; logika jest w kodzie serwera
-- (src/app/api/tasks/route.ts). Bez crona zapis na Grę dalej działa poprawnie, tylko wygasłe Zapisy
-- leżą w bazie do następnego zapisu na tę samą Grę.

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

-- Co minutę. Sekret jest w Supabase Vault pod nazwą cron_secret i ma tę samą wartość co CRON_SECRET na Vercelu.
-- Zapytanie czyta go dopiero przy wysyłce, a gdy go nie ma, nie znajduje wiersza i niczego nie wysyła.
-- Limit 10 s, bo serwer po przerwie wstaje wolniej.
select cron.schedule(
  'zadania-co-minute',
  '* * * * *',
  $$
    select net.http_post(
      url := 'https://letsteamup.pl/api/tasks',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer ' || decrypted_secret
      ),
      timeout_milliseconds := 10000
    )
    from vault.decrypted_secrets
    where name = 'cron_secret';
  $$
);

-- Raz dziennie, o 3:00 czasu UTC. Historia crona sama się nie czyści, a przybywa jej 1440 wierszy na dobę.
-- Uruchomienie przerwane restartem bazy nie ma end_time, dlatego liczy się też start_time.
-- Odpowiedzi HTTP (net._http_response) pg_net usuwa sam po 6 godzinach.
select cron.schedule(
  'czyszczenie-historii-crona',
  '0 3 * * *',
  $$
    delete from cron.job_run_details
    where coalesce(end_time, start_time) < now() - interval '7 days';
  $$
);
