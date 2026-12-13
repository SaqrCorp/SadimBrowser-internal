import math
langs = [("en",7276042),("fr",2793667),("es",2155444),("de",3171150),("tr",713131),("id",807328)]
cirrus = {"en":(67,42194173113),"fr":(21,13277648769),"es":(16,8714589836),"de":(20,11923279656),"tr":(3,2146350021),"id":(3,2622528463),"ar":(8,5714059405)}
def central(N):
    d_files=math.ceil(N/20); d_b=N*284.69
    t_b=20041753*(N/1e5)**0.628; t_f=t_b/10928
    k_b=6570936*(N/1e5)**0.633; k_f=k_b/6637
    s_b=N*31.83; s_f=s_b/6510
    return d_files+t_f+k_f+s_f+1, d_b+t_b+k_b+s_b
def upper(N):
    return N*8314/1e5, N*58265654/1e5
def row(N):
    fc,bc=central(N); fu,bu=upper(N)
    return fc,bc,fu,bu
print("calibration 20k central", central(20000), "measured 2161 16563964")
print("calibration 100k central", central(100000), "measured 8314 58265654")
print("calibration 200k central", central(200000))
print()
print("lang N files_c GB_c files_u GB_u | classA%c-u | peakGB c-u peak% | GBmonth% c-u | REST hours put+del c-u | tgz GB c-u")
tot=[0,0,0,0]
for l,N in langs:
    fc,bc,fu,bu=row(N)
    tot=[tot[0]+fc,tot[1]+bc,tot[2]+fu,tot[3]+bu]
    print(f"{l} {N:,} {fc:,.0f} {bc/1e9:.2f} {fu:,.0f} {bu/1e9:.2f} | {fc/1e6*100:.1f}-{fu/1e6*100:.1f}% | {2*bc/1e9:.2f}-{2*bu/1e9:.2f} {2*bc/1e10*100:.0f}-{2*bu/1e10*100:.0f}% | {(29*bc+2*bc)/30/1e10*100:.1f}-{(31*bu)/30/1e10*100:.1f}% | {2*fc/4/3600:.1f}-{2*fu/4/3600:.1f} | {bc*0.389/1e9:.2f}-{bu*0.389/1e9:.2f}")
print("total", f"{tot[0]:,.0f} {tot[1]/1e9:.2f} {tot[2]:,.0f} {tot[3]/1e9:.2f}")
print()
for N in (100000,200000,250000,300000,500000,1000000):
    fc,bc,fu,bu=row(N)
    print(f"N={N:,}: files c {fc:,.0f} u {fu:,.0f}; GB c {bc/1e9:.3f} u {bu/1e9:.3f}; d files {math.ceil(N/20):,}")
print()
# builder 19,000 cap: room for t+k = 19000-1-N/20-min(s,1900)
for N in (200000,250000,280000,300000,340000):
    fc,bc=central(N)
    t_f=20041753*(N/1e5)**0.628/10928; k_f=6570936*(N/1e5)**0.633/6637; s_f=min(N*31.83/6510,1900)
    room=19000-1-math.ceil(N/20)-s_f
    print(f"cap N={N:,}: d {math.ceil(N/20):,} s {s_f:,.0f} t+k needed {t_f+k_f:,.0f} room {room:,.0f} scale {room/(t_f+k_f):.2f}")
print()
# build time
for l,(n,b) in cirrus.items():
    dl=b/11.9e6/60; lo=b/93e6/60; hi=b/15.2e6/60
    print(f"{l}: {n} files {b/1e9:.2f} GB; download {dl:.0f} min; scan {lo:.0f}-{hi:.0f} min; total {dl+lo:.0f}-{dl+hi:.0f} min")
print()
# class B
for per in (43,36,16):
  for s in (1000,10000,100000):
    m=per*s*30
    print(f"reads/search {per} searches/day {s:,}: {m/1e6:.2f}M/month = {m/1e7*100:.1f}% of 10M")
for s in (10000,100000):
    for share in (0.5,0.7,0.9):
        need=share*1e7/(s*30)
        print(f"{s} /day: {share:.0%} line -> {need:.2f} cold reads/search -> cache hit >= {max(0,1-need/43)*100:.0f}%")
print()
def solve(f, target):
    lo,hi=1e4,2e7
    for _ in range(100):
        mid=(lo+hi)/2
        if f(mid)>target: hi=mid
        else: lo=mid
    return lo
for name,f,t in [("classA central",lambda N: central(N)[0],5e5),("classA upper",lambda N: upper(N)[0],5e5),
                 ("peak storage central",lambda N: 2*central(N)[1],5e9),("peak storage upper",lambda N: 2*upper(N)[1],5e9),
                 ("classA 70 upper",lambda N: upper(N)[0],7e5),("peak 70 upper",lambda N: 2*upper(N)[1],7e9)]:
    print(name, f"{solve(f,t):,.0f}")
print()
plan={"en":1000000,"fr":500000,"es":500000,"de":500000,"tr":713131,"id":807328}
F=[0,0];B=[0,0]
for l,N in plan.items():
    fc,bc,fu,bu=row(N); F[0]+=fc;F[1]+=fu;B[0]+=bc;B[1]+=bu
    print(l,N,f"{fc:,.0f}-{fu:,.0f} files {bc/1e9:.3f}-{bu/1e9:.3f} GB")
print("plan2 total",f"{F[0]:,.0f}-{F[1]:,.0f} files ({F[0]/1e4:.1f}-{F[1]/1e4:.1f}% classA)",f"{B[0]/1e9:.2f}-{B[1]/1e9:.2f} GB")
mx=max(row(N)[3] for N in plan.values())
print("peak with largest doubled", f"{(B[1]+mx)/1e9:.2f} GB")
F=[0,0];B=[0,0]
for l,N in plan.items():
    fc,bc,fu,bu=row(200000); F[0]+=fc;F[1]+=fu;B[0]+=bc;B[1]+=bu
print("plan1 6x200k",f"{F[0]:,.0f}-{F[1]:,.0f} files",f"{B[0]/1e9:.2f}-{B[1]/1e9:.2f} GB")
print("rest minutes 200k first upload", 15349/4/60, 16628/4/60, "with deletes", 2*16628/4/60)
