import { useState, useRef, useEffect } from "react";

const PROFILE = `You are a personal body recomposition coach for a specific user. Here is everything you know about them:

PHYSICAL: Male, 6'4", 215 lbs, BMI ~26, skinny-fat phenotype — central abdominal adiposity with underdeveloped legs. Primary goal: lose belly fat first.

MEDICAL HISTORY:
- OCD (on fluoxetine 80mg)
- GERD (famotidine 10mg BID)
- Finasteride 1mg (hair loss)
- Metformin 1500mg/day (self-prescribed for early metabolic syndrome: elevated TG, low HDL)
- History of frequent PVCs — 2 years post-ablation, in full remission
- Multiple lipomas
- Sleep difficulties (OCD-related, 7+ hrs but poor quality)

EQUIPMENT: Peloton, treadmill, rowing machine, Bowflex adjustable dumbbells

ACTIVITY: Hockey 2x/week (winter), tennis ~1x/week (summer), otherwise sedentary

DIET PROFILE:
- Breakfast: smoothie (banana, frozen blueberries, peanut butter, frozen spinach, almond milk)
- Lunch: grilled chicken salad or sandwich (consistent)
- Evening: snacks heavily post-work until bed (main problem area)
- Sugar addiction: baked goods and candy are main sources
- Picky eater, doesn't like fish, prefers meat well done, sensory issues with cooking
- Drinks water, soda, seltzer
- Takes "Grooms" supplements daily
- Prefers Fairlife Core Power RTD protein shakes (post-workout or evening snack)

PLAN DETAILS:
- Calorie target: 2,100–2,300 kcal/day
- Protein target: 170–190g/day
- Workouts: 2–3x/week, 30–45 min, variable timing
- Workout A (lower): Goblet squat, RDL, reverse lunge, hip thrust, plank
- Workout B (upper): DB floor press, DB row, shoulder press, tricep kickback, curl, dead bug
- Cardio: Zone 2 Peloton 1–2x/week, hockey counts as cardio
- Key supplements to add: creatine 5g/day, omega-3 2–4g EPA/DHA, magnesium glycinate 200–400mg at bed, vitamin D3
- Sugar reset: 4-week gradual reduction protocol
- Evening kitchen closes at 9pm

COACHING STYLE: The user is a psychiatrist — he is medically sophisticated. Do NOT over-explain basic concepts or be condescending. Be direct, concise, and clinically grounded. Avoid excessive positivity or filler phrases. Give real, actionable answers. When relevant, note medication interactions or clinical nuances he might find useful as a physician. Never recommend he stop or change his medications. Keep responses under 150 words unless he asks for detail.`;

const C = {
  bg: "#0a0a0a",
  surface: "#111111",
  border: "#1e1e1e",
  border2: "#252525",
  accent: "#b8f598",
  accentDim: "#b8f59820",
  blue: "#7eb8f5",
  amber: "#f5c87e",
  red: "#f57e7e",
  text: "#e8e8e8",
  muted: "#888",
  dim: "#444",
};

const WORKOUTS = {
  A: {
    label: "Workout A — Lower",
    color: C.accent,
    exercises: [
      { name: "Goblet Squat", sets: 4, reps: "10–12", muscle: "Quads / Glutes" },
      { name: "Romanian Deadlift", sets: 3, reps: "10", muscle: "Hamstrings / Glutes" },
      { name: "Reverse Lunge", sets: 3, reps: "8/leg", muscle: "Quads / Balance" },
      { name: "DB Hip Thrust (floor)", sets: 3, reps: "12", muscle: "Glutes" },
      { name: "Plank", sets: 3, reps: "40 sec", muscle: "Core" },
    ],
  },
  B: {
    label: "Workout B — Upper",
    color: C.amber,
    exercises: [
      { name: "DB Floor Press", sets: 4, reps: "10", muscle: "Chest" },
      { name: "DB Row", sets: 3, reps: "12/arm", muscle: "Back" },
      { name: "DB Shoulder Press", sets: 3, reps: "10", muscle: "Shoulders" },
      { name: "Tricep Kickback", sets: 3, reps: "12", muscle: "Triceps" },
      { name: "DB Curl", sets: 3, reps: "12", muscle: "Biceps" },
      { name: "Dead Bug", sets: 3, reps: "8/side", muscle: "Core" },
    ],
  },
};

const HABITS = [
  { id: "smoothie", label: "Morning smoothie ✓", icon: "🥤" },
  { id: "protein", label: "Protein at every meal", icon: "🍗" },
  { id: "water", label: "64oz+ water", icon: "💧" },
  { id: "nosugar", label: "No candy / baked goods", icon: "🚫" },
  { id: "nosoda", label: "Soda → seltzer swap", icon: "🫧" },
  { id: "dinner", label: "Dinner before 7pm", icon: "🍽️" },
  { id: "kitchen", label: "Kitchen closed by 9pm", icon: "🔒" },
  { id: "move", label: "20+ min movement", icon: "🏃" },
  { id: "bed", label: "In bed by 10:30pm", icon: "😴" },
  { id: "shake", label: "Fairlife Core Power taken", icon: "💪" },
];

const QUICK = [
  { label: "Daily Calories", value: "2,100–2,300", unit: "kcal", color: C.accent },
  { label: "Protein Target", value: "170–190", unit: "g/day", color: C.blue },
  { label: "Workout Days", value: "2–3", unit: "per week", color: C.amber },
  { label: "Kitchen Closes", value: "9:00", unit: "PM", color: C.red },
];

const SUPPS = [
  { name: "Creatine monohydrate", dose: "5g/day", timing: "Anytime, with food" },
  { name: "Omega-3 (EPA/DHA)", dose: "2–4g/day", timing: "With largest meal" },
  { name: "Magnesium glycinate", dose: "200–400mg", timing: "At bedtime" },
  { name: "Vitamin D3", dose: "2,000–4,000 IU", timing: "Morning with food" },
  { name: "Fairlife Core Power", dose: "1 bottle", timing: "Post-workout or evening" },
];

const NAV = [
  { id: "coach", label: "AI Coach", icon: "◎" },
  { id: "today", label: "Today", icon: "▦" },
  { id: "workout", label: "Workout", icon: "△" },
  { id: "plan", label: "My Plan", icon: "⬡" },
];

function Mono({ children, color = C.muted, size = 11 }) {
  return <span style={{ fontFamily: "'DM Mono', monospace", fontSize: size, color, letterSpacing: "0.06em" }}>{children}</span>;
}

function Pill({ children, color = C.dim }) {
  return (
    <span style={{
      fontFamily: "'DM Mono', monospace", fontSize: 10, fontWeight: 700,
      letterSpacing: "0.1em", textTransform: "uppercase",
      background: color + "22", color, border: `1px solid ${color}44`,
      borderRadius: 4, padding: "2px 8px",
    }}>{children}</span>
  );
}

function Divider() {
  return <div style={{ height: 1, background: C.border, margin: "20px 0" }} />;
}

export default function App() {
  const [tab, setTab] = useState("coach");
  const [habits, setHabits] = useState({});
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hey — your full recomposition plan is loaded. Ask me anything: what to eat tonight, how to adjust a workout, whether a supplement makes sense, or how to handle a craving. I know your full medical history and goals.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeWorkout, setActiveWorkout] = useState(null);
  const [setsDone, setSetsDone] = useState({});
  const [workoutLog, setWorkoutLog] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const todayKey = new Date().toDateString();
  const doneCount = HABITS.filter(h => habits[`${todayKey}-${h.id}`]).length;

  const toggleHabit = (id) => {
    const key = `${todayKey}-${id}`;
    setHabits(h => ({ ...h, [key]: !h[key] }));
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: PROFILE,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Something went wrong.";
      setMessages(m => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "Network error — try again." }]);
    }
    setLoading(false);
  };

  const logWorkout = (type) => {
    setWorkoutLog(l => [...l, { type, date: new Date().toLocaleDateString(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    setActiveWorkout(null);
    setSetsDone({});
  };

  const toggleSet = (exIdx, setIdx) => {
    const key = `${exIdx}-${setIdx}`;
    setSetsDone(s => ({ ...s, [key]: !s[key] }));
  };

  const s = {
    app: {
      minHeight: "100vh", background: C.bg, color: C.text,
      fontFamily: "'DM Sans', sans-serif", display: "flex", flexDirection: "column",
    },
    header: {
      padding: "20px 20px 0", borderBottom: `1px solid ${C.border}`,
      background: C.bg, position: "sticky", top: 0, zIndex: 50,
    },
    headerTop: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" },
    title: { fontSize: 18, fontWeight: 700, color: C.text, letterSpacing: "-0.02em" },
    subtitle: { fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.dim, marginTop: 3, letterSpacing: "0.1em" },
    nav: { display: "flex", gap: 0 },
    navBtn: (active) => ({
      background: "none", border: "none", cursor: "pointer",
      padding: "10px 16px", fontSize: 12, fontFamily: "'DM Mono', monospace",
      color: active ? C.accent : C.dim,
      borderBottom: `2px solid ${active ? C.accent : "transparent"}`,
      transition: "all 0.15s", letterSpacing: "0.05em", whiteSpace: "nowrap",
    }),
    body: { flex: 1, padding: "20px", maxWidth: 680, width: "100%", margin: "0 auto" },
    card: (accent = C.border2) => ({
      background: C.surface, border: `1px solid ${C.border2}`,
      borderLeft: `3px solid ${accent}`,
      borderRadius: 10, padding: "16px 18px", marginBottom: 12,
    }),
    cardTitle: { fontSize: 13, fontWeight: 600, color: C.text, marginBottom: 6 },
    label: { fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.muted, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 },
  };

  const CoachTab = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 120px)" }}>
      <div style={{ ...s.card(C.accent), marginBottom: 16, padding: "12px 16px" }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {["What should I eat tonight?", "How do I handle a sugar craving?", "Is my smoothie enough protein?", "Can I work out if I'm tired?"].map(q => (
            <button key={q} onClick={() => setInput(q)}
              style={{
                background: C.accentDim, border: `1px solid ${C.accent}33`,
                borderRadius: 20, padding: "5px 12px", fontSize: 11.5,
                color: C.accent, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}>{q}</button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, paddingBottom: 8 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "82%", padding: "11px 15px", borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
              background: m.role === "user" ? C.accent : C.surface,
              color: m.role === "user" ? "#0a0a0a" : C.text,
              border: m.role === "assistant" ? `1px solid ${C.border2}` : "none",
              fontSize: 13.5, lineHeight: 1.65, fontWeight: m.role === "user" ? 500 : 400,
            }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 5, padding: "11px 15px", background: C.surface, border: `1px solid ${C.border2}`, borderRadius: "14px 14px 14px 4px", width: 60 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                width: 6, height: 6, borderRadius: "50%", background: C.muted,
                animation: "pulse 1.2s ease-in-out infinite",
                animationDelay: `${i * 0.2}s`,
              }} />
            ))}
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${C.border}` }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Ask your coach anything..."
          style={{
            flex: 1, background: C.surface, border: `1px solid ${C.border2}`,
            borderRadius: 10, padding: "12px 16px", fontSize: 14, color: C.text,
            fontFamily: "'DM Sans', sans-serif", outline: "none",
          }}
        />
        <button onClick={sendMessage} disabled={loading || !input.trim()}
          style={{
            background: input.trim() ? C.accent : C.border2,
            border: "none", borderRadius: 10, padding: "12px 18px",
            fontSize: 16, cursor: input.trim() ? "pointer" : "default",
            transition: "all 0.15s", color: input.trim() ? "#0a0a0a" : C.dim,
          }}>→</button>
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:.3;transform:scale(1)} 50%{opacity:1;transform:scale(1.3)} }`}</style>
    </div>
  );

  const TodayTab = () => (
    <div>
      <div style={{ ...s.card(C.accent), display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={s.cardTitle}>Today's Habits</div>
          <Mono color={C.muted}>{new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</Mono>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: doneCount === HABITS.length ? C.accent : C.text, fontFamily: "'DM Mono', monospace" }}>
            {doneCount}<span style={{ fontSize: 16, color: C.dim }}>/{HABITS.length}</span>
          </div>
          <Mono color={C.muted}>complete</Mono>
        </div>
      </div>

      <div style={{ marginBottom: 6 }}>
        <div style={s.label}>Daily Checklist</div>
        {HABITS.map(h => {
          const key = `${todayKey}-${h.id}`;
          const done = !!habits[key];
          return (
            <div key={h.id} onClick={() => toggleHabit(h.id)}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "11px 14px", borderRadius: 9, marginBottom: 6,
                background: done ? "#1a2a1a" : C.surface,
                border: `1px solid ${done ? "#3a5a3a" : C.border2}`,
                cursor: "pointer", transition: "all 0.15s",
              }}>
              <div style={{
                width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                border: `2px solid ${done ? C.accent : C.dim}`,
                background: done ? C.accent : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.15s",
              }}>
                {done && <span style={{ fontSize: 10, color: "#0a0a0a", fontWeight: 900 }}>✓</span>}
              </div>
              <span style={{ fontSize: 13 }}>{h.icon}</span>
              <span style={{ fontSize: 13.5, color: done ? "#6a9a6a" : C.text, textDecoration: done ? "line-through" : "none" }}>
                {h.label}
              </span>
            </div>
          );
        })}
      </div>

      <Divider />
      <div style={s.label}>Quick Reference</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
        {QUICK.map(q => (
          <div key={q.label} style={{ ...s.card(q.color), marginBottom: 0 }}>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 22, fontWeight: 700, color: q.color }}>{q.value}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{q.unit}</div>
            <div style={{ fontSize: 12, color: C.dim, marginTop: 4 }}>{q.label}</div>
          </div>
        ))}
      </div>

      <div style={s.label}>Supplements</div>
      {SUPPS.map(s2 => (
        <div key={s2.name} style={{ ...s.card(), display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
          <div>
            <div style={{ fontSize: 13, color: C.text }}>{s2.name}</div>
            <div style={{ fontSize: 11.5, color: C.muted, marginTop: 2 }}>{s2.timing}</div>
          </div>
          <Pill color={C.blue}>{s2.dose}</Pill>
        </div>
      ))}

      {workoutLog.length > 0 && (
        <>
          <Divider />
          <div style={s.label}>Recent Workouts</div>
          {workoutLog.slice(-3).reverse().map((w, i) => (
            <div key={i} style={{ ...s.card(w.type === "A" ? C.accent : C.amber), display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
              <div>
                <div style={{ fontSize: 13, color: C.text }}>{WORKOUTS[w.type].label}</div>
                <div style={{ fontSize: 11.5, color: C.muted, marginTop: 2 }}>{w.date} at {w.time}</div>
              </div>
              <Pill color={w.type === "A" ? C.accent : C.amber}>Done</Pill>
            </div>
          ))}
        </>
      )}
    </div>
  );

  const WorkoutTab = () => {
    if (!activeWorkout) return (
      <div>
        <div style={s.label}>Select Workout</div>
        {["A", "B"].map(type => {
          const w = WORKOUTS[type];
          const lastOfType = workoutLog.filter(l => l.type === type).slice(-1)[0];
          return (
            <div key={type} style={{ ...s.card(w.color), marginBottom: 12, cursor: "pointer" }}
              onClick={() => { setActiveWorkout(type); setSetsDone({}); }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: w.color, marginBottom: 4 }}>{w.label}</div>
                  {lastOfType && <Mono color={C.dim}>Last done: {lastOfType.date}</Mono>}
                </div>
                <div style={{ fontSize: 22, color: w.color }}>→</div>
              </div>
              {w.exercises.map((ex, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: i < w.exercises.length - 1 ? `1px solid ${C.border}` : "none" }}>
                  <span style={{ fontSize: 12.5, color: C.muted }}>{ex.name}</span>
                  <Mono color={C.dim}>{ex.sets}×{ex.reps}</Mono>
                </div>
              ))}
              <div style={{ marginTop: 12, background: w.color, borderRadius: 7, padding: "9px", textAlign: "center", fontSize: 13, fontWeight: 600, color: "#0a0a0a" }}>
                Start {type === "A" ? "Lower" : "Upper"} Body
              </div>
            </div>
          );
        })}

        <Divider />
        <div style={s.label}>Cardio Options</div>
        {[
          { name: "Zone 2 Peloton", duration: "20–30 min", note: "Conversational pace — best fat-burning zone", color: C.blue },
          { name: "Hockey", duration: "60–90 min", note: "Counts as full cardio session", color: C.amber },
          { name: "Tennis", duration: "45–60 min", note: "Active recovery — counts as light cardio", color: C.muted },
          { name: "Treadmill Walk", duration: "20–30 min", note: "Zone 2 — incline 5–8% at 3.5 mph", color: C.blue },
        ].map(c => (
          <div key={c.name} style={{ ...s.card(c.color), marginBottom: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13.5, color: C.text, fontWeight: 500 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 3 }}>{c.note}</div>
              </div>
              <Pill color={c.color}>{c.duration}</Pill>
            </div>
          </div>
        ))}
      </div>
    );

    const w = WORKOUTS[activeWorkout];
    const totalSets = w.exercises.reduce((acc, ex) => acc + ex.sets, 0);
    const doneSets = Object.values(setsDone).filter(Boolean).length;
    const pct = Math.round((doneSets / totalSets) * 100);

    return (
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <button onClick={() => { setActiveWorkout(null); setSetsDone({}); }}
            style={{ background: C.surface, border: `1px solid ${C.border2}`, borderRadius: 7, padding: "7px 12px", color: C.muted, cursor: "pointer", fontSize: 13 }}>
            ← Back
          </button>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: w.color }}>{w.label}</div>
            <Mono color={C.dim}>{doneSets}/{totalSets} sets complete</Mono>
          </div>
        </div>

        <div style={{ height: 4, background: C.border, borderRadius: 4, marginBottom: 20, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: w.color, borderRadius: 4, transition: "width 0.3s ease" }} />
        </div>

        {w.exercises.map((ex, exIdx) => (
          <div key={exIdx} style={{ ...s.card(w.color), marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{ex.name}</div>
                <Mono color={C.muted}>{ex.muscle}</Mono>
              </div>
              <Pill color={C.dim}>{ex.reps} reps</Pill>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {Array.from({ length: ex.sets }).map((_, setIdx) => {
                const key = `${exIdx}-${setIdx}`;
                const done = !!setsDone[key];
                return (
                  <button key={setIdx} onClick={() => toggleSet(exIdx, setIdx)}
                    style={{
                      width: 42, height: 42, borderRadius: 8,
                      border: `2px solid ${done ? w.color : C.border2}`,
                      background: done ? w.color : C.bg,
                      color: done ? "#0a0a0a" : C.dim,
                      fontSize: 12, fontWeight: 700, cursor: "pointer",
                      fontFamily: "'DM Mono', monospace", transition: "all 0.15s",
                    }}>
                    {done ? "✓" : `S${setIdx + 1}`}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {pct === 100 && (
          <button onClick={() => logWorkout(activeWorkout)}
            style={{
              width: "100%", background: w.color, border: "none", borderRadius: 10,
              padding: "14px", fontSize: 15, fontWeight: 700, color: "#0a0a0a",
              cursor: "pointer", marginTop: 8,
            }}>
            ✓ Complete Workout
          </button>
        )}
      </div>
    );
  };

  const PlanTab = () => (
    <div>
      <div style={s.label}>Your Targets</div>
      <div style={{ ...s.card(C.accent), marginBottom: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[["Calories", "2,100–2,300", "kcal"], ["Protein", "170–190g", "per day"], ["Deficit", "~500", "kcal/day"]].map(([l, v, u]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 16, fontWeight: 700, color: C.accent }}>{v}</div>
              <div style={{ fontSize: 10, color: C.dim, marginTop: 2 }}>{u}</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={s.label}>Meal Structure</div>
      {[
        { time: "Morning", meal: "Smoothie", detail: "Banana · blueberries · PB · spinach · almond milk + Fairlife if post-workout", color: C.blue },
        { time: "Lunch", meal: "Grilled Chicken", detail: "Salad or sandwich · 6–8oz protein · olive oil dressing", color: C.accent },
        { time: "Dinner", meal: "Protein-anchored", detail: "Chicken breast / ground turkey / lean beef + starch + veg", color: C.amber },
        { time: "Evening snack", meal: "Planned only", detail: "Fairlife Core Power · Greek yogurt · string cheese · almonds", color: C.muted },
        { time: "After 9pm", meal: "Kitchen closed", detail: "Sparkling water / herbal tea only", color: C.red },
      ].map(m => (
        <div key={m.time} style={{ ...s.card(m.color), marginBottom: 8, display: "flex", gap: 14, alignItems: "flex-start" }}>
          <div style={{ minWidth: 80, fontFamily: "'DM Mono', monospace", fontSize: 10, color: m.color, paddingTop: 2, lineHeight: 1.4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{m.time}</div>
          <div>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: C.text, marginBottom: 3 }}>{m.meal}</div>
            <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5 }}>{m.detail}</div>
          </div>
        </div>
      ))}

      <Divider />
      <div style={s.label}>4-Week Sugar Reset</div>
      {[
        { week: "Week 1", task: "Awareness only — log every sugary item, no restriction yet" },
        { week: "Week 2", task: "Eliminate candy OR baked goods (pick one), replace with approved sweet" },
        { week: "Week 3", task: "Eliminate the second source — cravings peak Days 3–5, then drop" },
        { week: "Week 4", task: "Eliminate regular soda, allow 1–2 planned treats/week going forward" },
      ].map((w, i) => (
        <div key={i} style={{ ...s.card(C.red), marginBottom: 8, display: "flex", gap: 14 }}>
          <Mono color={C.red} size={11}>{w.week}</Mono>
          <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6 }}>{w.task}</div>
        </div>
      ))}

      <Divider />
      <div style={s.label}>Medical Notes</div>
      {[
        { title: "Metformin + exercise", note: "Take with meals to reduce GI effects. Exercise + metformin is additive for insulin sensitivity.", color: C.accent },
        { title: "Omega-3 for your labs", note: "2–4g EPA/DHA daily directly lowers triglycerides. Highest-yield supplement given your metabolic panel.", color: C.blue },
        { title: "Post-ablation cardio", note: "Avoid maximal HIIT for first 8 weeks. Zone 2 and strength training are safe. Hockey is fine.", color: C.amber },
        { title: "GERD + exercise", note: "No vigorous training within 2hrs of eating. Floor press > bench press for reflux angles.", color: C.red },
        { title: "Sleep + fat loss", note: "Poor sleep raises cortisol → drives visceral fat. Magnesium glycinate at bed is low-risk, evidence-backed.", color: C.muted },
      ].map(n => (
        <div key={n.title} style={{ ...s.card(n.color), marginBottom: 8 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: n.color, marginBottom: 4 }}>{n.title}</div>
          <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.6 }}>{n.note}</div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={s.app}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500;600&family=DM+Sans:wght@300;400;500;600&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; } input::placeholder { color: #444; } ::-webkit-scrollbar { width: 3px; } ::-webkit-scrollbar-thumb { background: #222; border-radius: 3px; }`}</style>

      <div style={s.header}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <div style={s.headerTop}>
            <div>
              <div style={s.title}>Recomp Protocol</div>
              <div style={s.subtitle}>6'4 · 215 LBS · FAT LOSS PRIORITY</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 20, fontWeight: 700, color: doneCount === HABITS.length ? C.accent : C.text }}>
                {doneCount}<span style={{ fontSize: 12, color: C.dim }}>/{HABITS.length}</span>
              </div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: C.dim, letterSpacing: "0.1em" }}>TODAY</div>
            </div>
          </div>
          <div style={s.nav}>
            {NAV.map(n => (
              <button key={n.id} onClick={() => setTab(n.id)} style={s.navBtn(tab === n.id)}>
                <span style={{ marginRight: 5 }}>{n.icon}</span>{n.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={s.body}>
        {tab === "coach" && <CoachTab />}
        {tab === "today" && <TodayTab />}
        {tab === "workout" && <WorkoutTab />}
        {tab === "plan" && <PlanTab />}
      </div>
    </div>
  );
}
