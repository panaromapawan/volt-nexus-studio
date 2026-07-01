import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Trash2, Plus, LogOut } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminDashboard,
  head: () => ({ meta: [{ title: "Admin — Mahaveer Power Solutions" }, { name: "robots", content: "noindex" }] }),
});

type EntityKey = "services" | "projects" | "clients" | "careers" | "blog_posts";

const CONFIG: Record<EntityKey, { label: string; slug: boolean; fields: { key: string; label: string; type?: "text" | "textarea" | "number"; placeholder?: string }[] }> = {
  services: {
    label: "Services",
    slug: true,
    fields: [
      { key: "title", label: "Title" },
      { key: "slug", label: "Slug", placeholder: "utility-solar" },
      { key: "summary", label: "Summary", type: "textarea" },
      { key: "icon", label: "Icon key (e.g. Sun, Wind, Zap)" },
      { key: "hero_image", label: "Hero image URL" },
      { key: "body_md", label: "Body (Markdown)", type: "textarea" },
      { key: "display_order", label: "Display order", type: "number" },
    ],
  },
  projects: {
    label: "Projects",
    slug: true,
    fields: [
      { key: "title", label: "Title" },
      { key: "slug", label: "Slug" },
      { key: "category", label: "Category (Solar, Wind, Transmission, Substation)" },
      { key: "client", label: "Client" },
      { key: "capacity", label: "Capacity (e.g. 150 MW)" },
      { key: "location", label: "Location" },
      { key: "year", label: "Year", type: "number" },
      { key: "summary", label: "Summary", type: "textarea" },
      { key: "cover_image", label: "Cover image URL" },
      { key: "body_md", label: "Body (Markdown)", type: "textarea" },
    ],
  },
  clients: {
    label: "Clients",
    slug: false,
    fields: [
      { key: "name", label: "Name" },
      { key: "sector", label: "Sector" },
      { key: "logo_url", label: "Logo URL" },
      { key: "display_order", label: "Display order", type: "number" },
    ],
  },
  careers: {
    label: "Careers",
    slug: true,
    fields: [
      { key: "title", label: "Title" },
      { key: "slug", label: "Slug" },
      { key: "department", label: "Department" },
      { key: "location", label: "Location" },
      { key: "employment_type", label: "Type (Full-time, Contract)" },
      { key: "description_md", label: "Description (Markdown)", type: "textarea" },
    ],
  },
  blog_posts: {
    label: "Blog",
    slug: true,
    fields: [
      { key: "title", label: "Title" },
      { key: "slug", label: "Slug" },
      { key: "excerpt", label: "Excerpt", type: "textarea" },
      { key: "cover_image", label: "Cover image URL" },
      { key: "author", label: "Author" },
      { key: "body_md", label: "Body (Markdown)", type: "textarea" },
    ],
  },
};

function AdminDashboard() {
  const navigate = useNavigate();
  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  };

  return (
    <section className="container-page py-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-display">Content dashboard</h1>
          <p className="text-sm text-muted-foreground">Manage all site content, inquiries, and applications.</p>
        </div>
        <Button variant="outline" onClick={signOut}><LogOut className="mr-2 h-4 w-4" />Sign out</Button>
      </div>

      <Tabs defaultValue="services">
        <TabsList className="flex flex-wrap">
          {(Object.keys(CONFIG) as EntityKey[]).map((k) => (
            <TabsTrigger key={k} value={k}>{CONFIG[k].label}</TabsTrigger>
          ))}
          <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
        </TabsList>
        {(Object.keys(CONFIG) as EntityKey[]).map((k) => (
          <TabsContent key={k} value={k} className="mt-6">
            <EntityManager entity={k} />
          </TabsContent>
        ))}
        <TabsContent value="inquiries" className="mt-6"><SubmissionsList table="inquiries" /></TabsContent>
        <TabsContent value="applications" className="mt-6"><SubmissionsList table="job_applications" /></TabsContent>
      </Tabs>
    </section>
  );
}

function EntityManager({ entity }: { entity: EntityKey }) {
  const cfg = CONFIG[entity];
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Record<string, any>>({ published: true });
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from(entity).select("*").order("created_at", { ascending: false });
    if (error) toast.error(error.message); else setRows(data || []);
    setLoading(false);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [entity]);

  const reset = () => { setForm({ published: true }); setEditingId(null); };

  const save = async () => {
    const payload: Record<string, any> = { published: true, ...form };
    // Coerce numbers
    cfg.fields.forEach((f) => {
      if (f.type === "number" && payload[f.key] !== undefined && payload[f.key] !== "") {
        payload[f.key] = Number(payload[f.key]);
      }
    });
    const client = supabase as any;
    let error;
    if (editingId) {
      ({ error } = await client.from(entity).update(payload).eq("id", editingId));
    } else {
      ({ error } = await client.from(entity).insert(payload));
    }
    if (error) return toast.error(error.message);
    toast.success("Saved");
    reset();
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this record?")) return;
    const { error } = await supabase.from(entity).delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    load();
  };

  const togglePublished = async (row: any) => {
    const { error } = await supabase.from(entity).update({ published: !row.published }).eq("id", row.id);
    if (error) return toast.error(error.message);
    load();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <Card className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-semibold">{cfg.label} ({rows.length})</h2>
        </div>
        {loading ? <p className="text-sm text-muted-foreground">Loading…</p> : (
          <div className="divide-y">
            {rows.map((r) => (
              <div key={r.id} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="font-medium">{r.title || r.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground truncate">{r.slug || r.sector || r.category}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={r.published ? "default" : "secondary"}>{r.published ? "Published" : "Draft"}</Badge>
                  <Switch checked={!!r.published} onCheckedChange={() => togglePublished(r)} />
                  <Button size="sm" variant="outline" onClick={() => { setEditingId(r.id); setForm(r); }}>Edit</Button>
                  <Button size="sm" variant="ghost" onClick={() => remove(r.id)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>
            ))}
            {rows.length === 0 && <p className="text-sm text-muted-foreground">No records yet.</p>}
          </div>
        )}
      </Card>
      <Card className="p-4 h-fit sticky top-24">
        <h3 className="font-semibold mb-3">{editingId ? "Edit" : "New"} {cfg.label.slice(0, -1)}</h3>
        <div className="space-y-3">
          {cfg.fields.map((f) => (
            <div key={f.key}>
              <Label className="text-xs">{f.label}</Label>
              {f.type === "textarea" ? (
                <Textarea rows={4} value={form[f.key] ?? ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
              ) : (
                <Input type={f.type === "number" ? "number" : "text"} value={form[f.key] ?? ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} />
              )}
            </div>
          ))}
          <div className="flex items-center gap-2">
            <Switch checked={form.published !== false} onCheckedChange={(v) => setForm({ ...form, published: v })} />
            <Label className="text-xs">Published</Label>
          </div>
          <div className="flex gap-2 pt-2">
            <Button onClick={save} className="flex-1"><Plus className="mr-2 h-4 w-4" />{editingId ? "Update" : "Create"}</Button>
            {editingId && <Button variant="outline" onClick={reset}>Cancel</Button>}
          </div>
        </div>
      </Card>
    </div>
  );
}

function SubmissionsList({ table }: { table: "inquiries" | "job_applications" }) {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    supabase.from(table).select("*").order("created_at", { ascending: false }).then(({ data }) => setRows(data || []));
  }, [table]);
  return (
    <Card className="p-4">
      <h2 className="font-semibold mb-3 capitalize">{table.replace("_", " ")} ({rows.length})</h2>
      <div className="divide-y">
        {rows.map((r) => (
          <div key={r.id} className="py-3 text-sm">
            <div className="flex items-center justify-between">
              <div className="font-medium">{r.name} — <span className="text-muted-foreground">{r.email}</span></div>
              <div className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString()}</div>
            </div>
            {r.subject && <div className="text-xs mt-1">Subject: {r.subject}</div>}
            {r.company && <div className="text-xs">Company: {r.company}</div>}
            {r.phone && <div className="text-xs">Phone: {r.phone}</div>}
            {r.message && <div className="mt-1 text-muted-foreground whitespace-pre-wrap">{r.message}</div>}
            {r.cover_letter && <div className="mt-1 text-muted-foreground whitespace-pre-wrap">{r.cover_letter}</div>}
            {r.resume_url && <a href={r.resume_url} className="text-primary underline text-xs" target="_blank" rel="noreferrer">Resume</a>}
          </div>
        ))}
        {rows.length === 0 && <p className="text-sm text-muted-foreground">No submissions yet.</p>}
      </div>
    </Card>
  );
}
