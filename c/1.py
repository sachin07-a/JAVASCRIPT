import csv
records = {101: ("Aisha",8.7),102:("Rohan",8.1)}

with open("records.csv", "w", newline="") as f:
    w= csv.writer(f)
    w.writerow(["roll","name","cgpa"])
    for roll,(name,cgpa) in records.items():
        w.writerow([roll,name,cgpa])

loaded= {}
with open("records.csv") as f:
    for row in csv.DictReader(f):
        loaded[int(row["roll"])]=(row["name"],float(row["cgpa"]))
print(loaded)
print("hello ,ji")
