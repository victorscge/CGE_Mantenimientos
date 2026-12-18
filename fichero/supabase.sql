-- Fichero · sincronización en la nube (Supabase del equipo)
-- Ya aplicado en el proyecto "Mantenimientos_intermedios". Se deja aquí como referencia.
-- Lectura pública (consulta sin entrar); escritura solo para editores de la tabla "miembros" (función es_miembro(true)).
-- El documento de la nube NO incluye las contraseñas locales de Fichero (ST.acceso).
create table if not exists public.fichero_proyectos(id text primary key, doc jsonb not null, actualizado timestamptz not null default now(), autor text);
create table if not exists public.fichero_registros(proyecto text not null, id text not null, data jsonb, orden bigint not null default 0, borrado boolean not null default false, actualizado timestamptz not null default now(), autor text, primary key(proyecto,id));
create table if not exists public.fichero_imagenes(proyecto text not null, id text not null, data text, actualizado timestamptz not null default now(), autor text, primary key(proyecto,id));
-- (triggers de fecha, políticas RLS y publicación Realtime: ver la migración "fichero_sincronizacion")
