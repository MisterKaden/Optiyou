"""Generate CSS for the two conceptual cutaways. Atlas order follows station IDs."""
stations='R1 R2 C1 C2 D1 D2 W1 P1 S1 M1 L1 B1 T1 E1 A1 F1 Y1 X1 M2 U1'.split()
for i,name in enumerate(stations):
 print('.model-%s{background-position:%g%% %g%%}'%(name,i%5*25,i//5*100/3))
slots=[(31,52),(30,24),(15,40),(64,76),(53,22),(54,56),(56,38),(83,24),(15,73),(32,76),(85,47),(86,72),
       (26,21),(56,21),(16,48),(83,21),(73,45),(85,73),(16,74),(59,71),(16,35),(52,54),(72,63),(84,57)]
for i,(x,y) in enumerate(slots):print('.pos%d{left:%g%%;top:%g%%}'%(i,x,y))
