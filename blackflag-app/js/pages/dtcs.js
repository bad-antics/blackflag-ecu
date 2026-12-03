/* ============ DTC Library ============ */
/* OBD-II Diagnostic Trouble Codes database */
const DTC_DB = [
  // Powertrain — Fuel & Air metering (P0xxx)
  {code:'P0100',sys:'P',sev:'med',desc:'Mass or Volume Air Flow Circuit Malfunction',causes:['Dirty MAF sensor','Wiring fault','ECU fault']},
  {code:'P0101',sys:'P',sev:'low',desc:'Mass Air Flow Circuit Range/Performance',causes:['Vacuum leak','Dirty MAF','Restricted intake']},
  {code:'P0102',sys:'P',sev:'med',desc:'Mass Air Flow Circuit Low Input',causes:['MAF wiring short','Failed MAF']},
  {code:'P0103',sys:'P',sev:'med',desc:'Mass Air Flow Circuit High Input',causes:['MAF wiring open','Failed MAF']},
  {code:'P0104',sys:'P',sev:'low',desc:'MAF Circuit Intermittent',causes:['Loose connector','Wiring chafe']},
  {code:'P0105',sys:'P',sev:'low',desc:'MAP/BARO Circuit Malfunction',causes:['MAP sensor','Vacuum hose']},
  {code:'P0106',sys:'P',sev:'low',desc:'MAP/BARO Circuit Range/Performance',causes:['Sensor drift','Vacuum leak']},
  {code:'P0107',sys:'P',sev:'med',desc:'MAP/BARO Circuit Low Input',causes:['Short to ground','Failed sensor']},
  {code:'P0108',sys:'P',sev:'med',desc:'MAP/BARO Circuit High Input',causes:['Short to 5V','Failed sensor']},
  {code:'P0110',sys:'P',sev:'med',desc:'IAT Circuit Malfunction',causes:['IAT sensor','Wiring']},
  {code:'P0111',sys:'P',sev:'low',desc:'IAT Circuit Range/Performance',causes:['Sensor drift']},
  {code:'P0112',sys:'P',sev:'med',desc:'IAT Circuit Low Input',causes:['Short','Failed sensor']},
  {code:'P0113',sys:'P',sev:'med',desc:'IAT Circuit High Input',causes:['Open','Failed sensor']},
  {code:'P0115',sys:'P',sev:'med',desc:'ECT Circuit Malfunction',causes:['Coolant temp sensor','Wiring']},
  {code:'P0116',sys:'P',sev:'low',desc:'ECT Circuit Range/Performance',causes:['Sensor drift','Air pocket']},
  {code:'P0117',sys:'P',sev:'med',desc:'ECT Circuit Low Input',causes:['Short','Failed sensor']},
  {code:'P0118',sys:'P',sev:'med',desc:'ECT Circuit High Input',causes:['Open','Failed sensor']},
  {code:'P0120',sys:'P',sev:'med',desc:'TPS Circuit Malfunction',causes:['Throttle position sensor','Wiring']},
  {code:'P0121',sys:'P',sev:'low',desc:'TPS Circuit Range/Performance',causes:['Sensor wear','Binding throttle']},
  {code:'P0122',sys:'P',sev:'med',desc:'TPS Circuit Low Input',causes:['Short','Failed TPS']},
  {code:'P0123',sys:'P',sev:'med',desc:'TPS Circuit High Input',causes:['Open','Failed TPS']},
  {code:'P0125',sys:'P',sev:'low',desc:'Insufficient Coolant Temp for Closed Loop',causes:['Thermostat stuck open']},
  {code:'P0128',sys:'P',sev:'low',desc:'Coolant Thermostat Below Regulating Temperature',causes:['Thermostat','Coolant level']},
  {code:'P0129',sys:'P',sev:'low',desc:'Barometric Pressure Circuit Low',causes:['BARO sensor','Vacuum line']},
  {code:'P0130',sys:'P',sev:'med',desc:'O2 Sensor Circuit Malfunction (Bank 1)',causes:['O2 sensor','Wiring','Exhaust leak']},
  {code:'P0131',sys:'P',sev:'med',desc:'O2 Sensor Low Voltage (B1S1)',causes:['Vacuum leak','Dead sensor','Rich mixture']},
  {code:'P0132',sys:'P',sev:'med',desc:'O2 Sensor High Voltage (B1S1)',causes:['Lean mixture','Contaminated sensor']},
  {code:'P0133',sys:'P',sev:'med',desc:'O2 Sensor Slow Response (B1S1)',causes:['Aged sensor','Exhaust leak']},
  {code:'P0134',sys:'P',sev:'med',desc:'O2 Sensor No Activity (B1S1)',causes:['Blown fuse','Wiring','Sensor']},
  {code:'P0135',sys:'P',sev:'med',desc:'O2 Sensor Heater Circuit (B1S1)',causes:['Heater element','Wiring','Fuse']},
  {code:'P0136',sys:'P',sev:'med',desc:'O2 Sensor Circuit Malfunction (B1S2)',causes:['Downstream O2 sensor']},
  {code:'P0137',sys:'P',sev:'low',desc:'O2 Sensor Low Voltage (B1S2)',causes:['Exhaust leak','Sensor']},
  {code:'P0138',sys:'P',sev:'low',desc:'O2 Sensor High Voltage (B1S2)',causes:['Sensor','Catalyst inefficiency']},
  {code:'P0139',sys:'P',sev:'low',desc:'O2 Sensor Slow Response (B1S2)',causes:['Aged sensor']},
  {code:'P0140',sys:'P',sev:'low',desc:'O2 Sensor No Activity (B1S2)',causes:['Wiring','Sensor']},
  {code:'P0141',sys:'P',sev:'med',desc:'O2 Sensor Heater Circuit (B1S2)',causes:['Heater','Wiring']},
  {code:'P0150',sys:'P',sev:'med',desc:'O2 Sensor Circuit Malfunction (B2S1)',causes:['Bank 2 O2 sensor']},
  {code:'P0155',sys:'P',sev:'med',desc:'O2 Sensor Heater Circuit (B2S1)',causes:['Bank 2 heater']},
  {code:'P0160',sys:'P',sev:'med',desc:'O2 Sensor Circuit Malfunction (B2S2)',causes:['Bank 2 downstream O2']},
  {code:'P0161',sys:'P',sev:'low',desc:'O2 Sensor Low Voltage (B2S2)',causes:['Exhaust leak']},
  {code:'P0165',sys:'P',sev:'med',desc:'O2 Sensor Heater Circuit (B2S2)',causes:['Bank 2 heater']},
  // Misfire & fuel trim
  {code:'P0171',sys:'P',sev:'high',desc:'System Too Lean (Bank 1)',causes:['Vacuum leak','Low fuel pressure','Dirty MAF','O2 sensor']},
  {code:'P0172',sys:'P',sev:'high',desc:'System Too Rich (Bank 1)',causes:['High fuel pressure','Leaking injector','MAP sensor','O2 sensor']},
  {code:'P0174',sys:'P',sev:'med',desc:'System Too Lean (Bank 2)',causes:['Bank 2 vacuum leak','Fuel trim']},
  {code:'P0175',sys:'P',sev:'med',desc:'System Too Rich (Bank 2)',causes:['Bank 2 rich condition']},
  {code:'P0180',sys:'P',sev:'low',desc:'Fuel Temperature Sensor Circuit',causes:['Fuel temp sensor','Wiring']},
  {code:'P0181',sys:'P',sev:'low',desc:'Fuel Temp Sensor Range/Performance',causes:['Sensor drift']},
  {code:'P0182',sys:'P',sev:'med',desc:'Fuel Temp Sensor Low Input',causes:['Short','Sensor']},
  {code:'P0183',sys:'P',sev:'med',desc:'Fuel Temp Sensor High Input',causes:['Open','Sensor']},
  {code:'P0190',sys:'P',sev:'high',desc:'Fuel Rail Pressure Sensor Circuit',causes:['Rail pressure sensor','Wiring']},
  {code:'P0191',sys:'P',sev:'high',desc:'Fuel Rail Pressure Low',causes:['Sensor','Fuel pump','Clogged filter']},
  {code:'P0192',sys:'P',sev:'high',desc:'Fuel Rail Pressure High',causes:['Sensor','Pressure regulator']},
  {code:'P0193',sys:'P',sev:'med',desc:'Fuel Rail Pressure Intermittent',causes:['Wiring','Connector']},
  {code:'P0200',sys:'P',sev:'high',desc:'Injector Circuit Malfunction',causes:['Injector driver','Wiring','ECU']},
  {code:'P0201',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 1',causes:['Injector 1','Wiring']},
  {code:'P0202',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 2',causes:['Injector 2','Wiring']},
  {code:'P0203',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 3',causes:['Injector 3','Wiring']},
  {code:'P0204',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 4',causes:['Injector 4','Wiring']},
  {code:'P0205',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 5',causes:['Injector 5','Wiring']},
  {code:'P0206',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 6',causes:['Injector 6','Wiring']},
  {code:'P0217',sys:'P',sev:'high',desc:'Engine Over Temperature Condition',causes:['Coolant temp','Thermostat','Radiator','Water pump']},
  {code:'P0218',sys:'P',sev:'high',desc:'Transmission Over Temperature',causes:['Trans temp','Cooler','Fluid']},
  {code:'P0219',sys:'P',sev:'high',desc:'Engine Overspeed Condition',causes:['Sensor fault','Mechanical']},
  {code:'P0220',sys:'P',sev:'high',desc:'TPS Circuit B Malfunction',causes:['Secondary TPS','Wiring']},
  {code:'P0221',sys:'P',sev:'low',desc:'TPS B Range/Performance',causes:['Sensor drift']},
  {code:'P0222',sys:'P',sev:'med',desc:'TPS B Low Input',causes:['Short','Sensor']},
  {code:'P0223',sys:'P',sev:'med',desc:'TPS B High Input',causes:['Open','Sensor']},
  {code:'P0230',sys:'P',sev:'high',desc:'Fuel Pump Primary Circuit',causes:['Fuel pump relay','Pump','Wiring']},
  {code:'P0234',sys:'P',sev:'high',desc:'Turbo/Supercharger Overboost',causes:['Wastegate','Boost control','Leak']},
  {code:'P0235',sys:'P',sev:'med',desc:'Turbo Boost Sensor Circuit',causes:['MAP/BARO sensor']},
  {code:'P0240',sys:'P',sev:'med',desc:'Wastegate Solenoid Circuit',causes:['Solenoid','Wiring']},
  {code:'P0250',sys:'P',sev:'med',desc:'Boost Control Solenoid A',causes:['Solenoid','Vacuum lines']},
  {code:'P0261',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 1 Low',causes:['Injector','Wiring']},
  {code:'P0262',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 1 High',causes:['Injector driver']},
  {code:'P0300',sys:'P',sev:'high',desc:'Random/Multiple Cylinder Misfire',causes:['Ignition','Fuel','Compression','Vacuum leak']},
  {code:'P0301',sys:'P',sev:'high',desc:'Cylinder 1 Misfire',causes:['Plug','Coil','Injector','Compression']},
  {code:'P0302',sys:'P',sev:'high',desc:'Cylinder 2 Misfire',causes:['Plug','Coil','Injector','Compression']},
  {code:'P0303',sys:'P',sev:'high',desc:'Cylinder 3 Misfire',causes:['Plug','Coil','Injector','Compression']},
  {code:'P0304',sys:'P',sev:'high',desc:'Cylinder 4 Misfire',causes:['Plug','Coil','Injector','Compression']},
  {code:'P0305',sys:'P',sev:'high',desc:'Cylinder 5 Misfire',causes:['Plug','Coil','Injector','Compression']},
  {code:'P0306',sys:'P',sev:'high',desc:'Cylinder 6 Misfire',causes:['Plug','Coil','Injector','Compression']},
  {code:'P0320',sys:'P',sev:'high',desc:'Ignition/Distributor Engine Speed Circuit',causes:['CKP sensor','Wiring','Reluctor']},
  {code:'P0325',sys:'P',sev:'high',desc:'Knock Sensor Circuit (Bank 1)',causes:['Knock sensor','Wiring','Torque']},
  {code:'P0327',sys:'P',sev:'high',desc:'Knock Sensor Circuit Low (B1)',causes:['Sensor','Wiring']},
  {code:'P0330',sys:'P',sev:'high',desc:'Knock Sensor Circuit (Bank 2)',causes:['Sensor','Wiring']},
  {code:'P0335',sys:'P',sev:'high',desc:'Crankshaft Position Sensor Circuit',causes:['CKP sensor','Wiring','Air gap','Reluctor']},
  {code:'P0336',sys:'P',sev:'high',desc:'CKP Circuit Range/Performance',causes:['Sensor gap','Damaged reluctor','Sensor']},
  {code:'P0337',sys:'P',sev:'high',desc:'CKP Circuit Low Input',causes:['Short to ground','Sensor']},
  {code:'P0338',sys:'P',sev:'high',desc:'CKP Circuit High Input',causes:['Open','Sensor']},
  {code:'P0339',sys:'P',sev:'high',desc:'Crankshaft Position Intermittent',causes:['Wiring','Connector','Sensor']},
  {code:'P0340',sys:'P',sev:'high',desc:'Camshaft Position Sensor Circuit',causes:['CMP sensor','Wiring','Timing']},
  {code:'P0341',sys:'P',sev:'high',desc:'CMP Circuit Range/Performance',causes:['Sensor','Timing chain']},
  {code:'P0345',sys:'P',sev:'high',desc:'Camshaft Position Sensor Circuit (B1)',causes:['Sensor','Wiring']},
  {code:'P0350',sys:'P',sev:'high',desc:'Ignition Coil Primary/Secondary Circuit',causes:['Coil','Wiring']},
  {code:'P0351',sys:'P',sev:'high',desc:'Ignition Coil A Circuit',causes:['Coil 1','Wiring']},
  {code:'P0352',sys:'P',sev:'high',desc:'Ignition Coil B Circuit',causes:['Coil 2','Wiring']},
  {code:'P0353',sys:'P',sev:'high',desc:'Ignition Coil C Circuit',causes:['Coil 3','Wiring']},
  {code:'P0354',sys:'P',sev:'high',desc:'Ignition Coil D Circuit',causes:['Coil 4','Wiring']},
  {code:'P0365',sys:'P',sev:'high',desc:'Camshaft Position Sensor Circuit (B2)',causes:['Bank 2 CMP']},
  // Emissions
  {code:'P0400',sys:'P',sev:'med',desc:'EGR Flow Malfunction',causes:['EGR valve','Passages','Vacuum']},
  {code:'P0401',sys:'P',sev:'med',desc:'EGR Insufficient Flow',causes:['Carbon buildup','Vacuum leak','Valve']},
  {code:'P0402',sys:'P',sev:'med',desc:'EGR Excessive Flow',causes:['Stuck EGR','Vacuum']},
  {code:'P0403',sys:'P',sev:'med',desc:'EGR Circuit Malfunction',causes:['EGR solenoid','Wiring']},
  {code:'P0404',sys:'P',sev:'med',desc:'EGR Circuit Range/Performance',causes:['Position sensor','Valve']},
  {code:'P0405',sys:'P',sev:'med',desc:'EGR Sensor Circuit Low',causes:['Position sensor','Wiring']},
  {code:'P0406',sys:'P',sev:'med',desc:'EGR Sensor Circuit High',causes:['Position sensor','Wiring']},
  {code:'P0410',sys:'P',sev:'med',desc:'Secondary Air Injection Malfunction',causes:['Air pump','Valves','Hoses']},
  {code:'P0411',sys:'P',sev:'med',desc:'Secondary Air Flow Incorrect',causes:['Pump','Valves','Leaks']},
  {code:'P0412',sys:'P',sev:'med',desc:'Secondary Air Injection Relay',causes:['Relay','Wiring']},
  {code:'P0420',sys:'P',sev:'med',desc:'Catalyst System Efficiency Below Threshold (B1)',causes:['Catalyst','O2 sensor','Exhaust leak']},
  {code:'P0421',sys:'P',sev:'low',desc:'Warm Up Catalyst Efficiency (B1)',causes:['Warm-up cat','O2 sensor']},
  {code:'P0430',sys:'P',sev:'med',desc:'Catalyst System Efficiency Below Threshold (B2)',causes:['Bank 2 catalyst']},
  {code:'P0440',sys:'P',sev:'low',desc:'EVAP System Malfunction',causes:['Gas cap','Purge valve','Vapor lines']},
  {code:'P0441',sys:'P',sev:'low',desc:'EVAP Incorrect Purge Flow',causes:['Purge valve','Canister','Lines']},
  {code:'P0442',sys:'P',sev:'low',desc:'EVAP Small Leak Detected',causes:['Gas cap','Loose hose','Purge valve']},
  {code:'P0443',sys:'P',sev:'med',desc:'EVAP Purge Control Valve Circuit',causes:['Purge valve','Wiring']},
  {code:'P0446',sys:'P',sev:'med',desc:'EVAP Vent Control Circuit',causes:['Vent valve','Wiring']},
  {code:'P0450',sys:'P',sev:'high',desc:'EVAP Pressure Sensor Circuit',causes:['Pressure sensor','Wiring']},
  {code:'P0452',sys:'P',sev:'med',desc:'EVAP Pressure Sensor Low',causes:['Sensor','Wiring']},
  {code:'P0453',sys:'P',sev:'med',desc:'EVAP Pressure Sensor High',causes:['Sensor','Wiring']},
  {code:'P0454',sys:'P',sev:'low',desc:'EVAP Pressure Sensor Intermittent',causes:['Wiring','Connector']},
  {code:'P0455',sys:'P',sev:'low',desc:'EVAP Large Leak Detected',causes:['Gas cap','Disconnected hose','Canister']},
  {code:'P0456',sys:'P',sev:'low',desc:'EVAP Very Small Leak Detected',causes:['Gas cap seal','Purge valve','Canister']},
  {code:'P0460',sys:'P',sev:'high',desc:'Fuel Level Sensor Circuit',causes:['Level sensor','Wiring','Sender']},
  {code:'P0461',sys:'P',sev:'med',desc:'Fuel Level Sensor Range/Performance',causes:['Sensor','Float arm']},
  {code:'P0462',sys:'P',sev:'med',desc:'Fuel Level Sensor Low Input',causes:['Short','Sensor']},
  {code:'P0463',sys:'P',sev:'med',desc:'Fuel Level Sensor High Input',causes:['Open','Sensor']},
  {code:'P0500',sys:'P',sev:'med',desc:'Vehicle Speed Sensor Malfunction',causes:['VSS','Wiring','Cluster']},
  {code:'P0501',sys:'P',sev:'med',desc:'Vehicle Speed Sensor Range/Performance',causes:['Sensor','Tire size']},
  {code:'P0505',sys:'P',sev:'low',desc:'Idle Control System Malfunction',causes:['IAC valve','Vacuum leak','Throttle']},
  {code:'P0506',sys:'P',sev:'low',desc:'Idle Speed Lower Than Expected',causes:['Vacuum leak','IAC','Throttle coking']},
  {code:'P0507',sys:'P',sev:'low',desc:'Idle Speed Higher Than Expected',causes:['Vacuum leak','IAC','PCV']},
  {code:'P0510',sys:'P',sev:'med',desc:'Closed Throttle Position Switch',causes:['TPS switch','Wiring']},
  {code:'P0520',sys:'P',sev:'low',desc:'Oil Pressure Sensor/Switch Circuit',causes:['Oil pressure switch','Wiring']},
  {code:'P0521',sys:'P',sev:'low',desc:'Oil Pressure Sensor Range/Performance',causes:['Sensor','Oil pressure']},
  {code:'P0522',sys:'P',sev:'low',desc:'Oil Pressure Sensor Low Voltage',causes:['Sensor','Wiring']},
  {code:'P0523',sys:'P',sev:'low',desc:'Oil Pressure Sensor High Voltage',causes:['Sensor','Wiring']},
  {code:'P0524',sys:'P',sev:'med',desc:'Engine Oil Pressure Too Low',causes:['Oil level','Pump','Filter','Bearings']},
  {code:'P0562',sys:'P',sev:'high',desc:'System Voltage Low',causes:['Battery','Alternator','Wiring','Ground']},
  {code:'P0563',sys:'P',sev:'high',desc:'System Voltage High',causes:['Alternator','Regulator']},
  {code:'P0571',sys:'P',sev:'med',desc:'Brake Switch Circuit',causes:['Brake switch','Wiring','Pedal']},
  {code:'P0600',sys:'P',sev:'high',desc:'Serial Communication Link Malfunction',causes:['CAN bus','Wiring','Module']},
  {code:'P0601',sys:'P',sev:'high',desc:'Internal Control Module Memory Check',causes:['ECU internal fault','Replace ECU']},
  {code:'P0602',sys:'P',sev:'high',desc:'Control Module Programming Error',causes:['Flash corruption','Programming error']},
  {code:'P0603',sys:'P',sev:'high',desc:'Internal Control Module Keep Alive Memory',causes:['ECU fault']},
  {code:'P0604',sys:'P',sev:'high',desc:'Internal Control Module Random Access Memory',causes:['ECU fault']},
  {code:'P0605',sys:'P',sev:'high',desc:'Internal Control Module Read Only Memory',causes:['ECU fault']},
  {code:'P0606',sys:'P',sev:'high',desc:'ECU Processor Fault',causes:['ECU hardware fault']},
  {code:'P0620',sys:'P',sev:'high',desc:'Generator Control Circuit',causes:['Alternator control','Wiring']},
  {code:'P0622',sys:'P',sev:'high',desc:'Generator Field/F Terminal Circuit',causes:['Alternator','Regulator']},
  {code:'P0630',sys:'P',sev:'med',desc:'VIN Not Programmed in ECM',causes:['VIN programming required']},
  {code:'P0650',sys:'P',sev:'med',desc:'Malfunction Indicator Lamp Control Circuit',causes:['MIL circuit','Wiring','ECU']},
  {code:'P0700',sys:'P',sev:'med',desc:'Transmission Control System Malfunction',causes:['TCM','CAN bus','Wiring']},
  {code:'P0705',sys:'P',sev:'high',desc:'Transmission Range Sensor Circuit',causes:['Range sensor','Wiring','Shifter']},
  {code:'P0710',sys:'P',sev:'high',desc:'Transmission Fluid Temperature Sensor',causes:['Temp sensor','Wiring']},
  {code:'P0715',sys:'P',sev:'high',desc:'Input/Turbine Speed Sensor Circuit',causes:['Speed sensor','Wiring']},
  {code:'P0720',sys:'P',sev:'high',desc:'Output Speed Sensor Circuit',causes:['Speed sensor','Wiring']},
  {code:'P0730',sys:'P',sev:'high',desc:'Incorrect Gear Ratio',causes:['Slipping clutch','Solenoid','Internal']},
  {code:'P0740',sys:'P',sev:'high',desc:'Torque Converter Clutch Circuit',causes:['TCC solenoid','Wiring','ATF']},
  {code:'P0750',sys:'P',sev:'high',desc:'Shift Solenoid A Malfunction',causes:['Solenoid','Wiring','Valve body']},
  {code:'P0755',sys:'P',sev:'high',desc:'Pressure Control Solenoid B',causes:['Solenoid','Wiring']},
  {code:'P0760',sys:'P',sev:'high',desc:'Shift Solenoid C Malfunction',causes:['Solenoid','Wiring']},
  {code:'P0770',sys:'P',sev:'high',desc:'Shift Solenoid E Malfunction',causes:['Solenoid','Wiring']},
  // Chassis
  {code:'C0035',sys:'C',sev:'med',desc:'Left Front Wheel Speed Sensor Circuit',causes:['WSS','Tone ring','Wiring','Hub']},
  {code:'C0040',sys:'C',sev:'med',desc:'Right Front Wheel Speed Sensor Circuit',causes:['WSS','Tone ring','Wiring']},
  {code:'C0045',sys:'C',sev:'med',desc:'Left Rear Wheel Speed Sensor Circuit',causes:['WSS','Tone ring','Wiring']},
  {code:'C0050',sys:'C',sev:'med',desc:'Right Rear Wheel Speed Sensor Circuit',causes:['WSS','Tone ring','Wiring']},
  {code:'C0110',sys:'C',sev:'high',desc:'Pump Motor Circuit Open (ABS)',causes:['ABS pump','Wiring','Relay']},
  {code:'C0121',sys:'C',sev:'high',desc:'Valve Relay Circuit (ABS)',causes:['ABS valve','Wiring']},
  {code:'C1233',sys:'C',sev:'med',desc:'Left Front Wheel Speed Signal Erratic',causes:['WSS','Tone ring damage','Debris']},
  {code:'C1234',sys:'C',sev:'med',desc:'Right Front Wheel Speed Signal Erratic',causes:['WSS','Tone ring']},
  {code:'C1241',sys:'C',sev:'med',desc:'Low Battery Voltage (ABS)',causes:['Battery','Charging system']},
  {code:'C1250',sys:'C',sev:'high',desc:'ABS Pump Motor Over Temperature',causes:['Pump overheat','Fluid','Driving style']},
  {code:'C1700',sys:'C',sev:'med',desc:'Brake Switch Circuit (ABS)',causes:['Brake switch','Wiring']},
  {code:'C1710',sys:'C',sev:'high',desc:'Brake Pressure Sensor Circuit',causes:['Pressure sensor','Wiring']},
  // Body
  {code:'B1000',sys:'B',sev:'med',desc:'ECU Malfunction (Body)',causes:['Body control module fault']},
  {code:'B1001',sys:'B',sev:'med',desc:'Driver Airbag Deployment Control',causes:['Airbag module','Clock spring','Crash data']},
  {code:'B1003',sys:'B',sev:'med',desc:'Passenger Airbag Deployment Control',causes:['Airbag','Sensor','Wiring']},
  {code:'B1318',sys:'B',sev:'med',desc:'Battery Voltage Low (Body)',causes:['Battery','Alternator']},
  {code:'B1342',sys:'B',sev:'low',desc:'Driver Seat Belt Sensor',causes:['Belt sensor','Wiring']},
  {code:'B2477',sys:'B',sev:'low',desc:'Transponder Key EEPROM Error',causes:['Key EEPROM','Immobilizer']},
  // Network
  {code:'U0001',sys:'U',sev:'high',desc:'High Speed CAN Communication Bus Off',causes:['CAN wiring','Termination','Module']},
  {code:'U0010',sys:'U',sev:'high',desc:'CAN Communication Bus Off (Generic)',causes:['CAN-H/L','120Ω resistors','Module']},
  {code:'U0073',sys:'U',sev:'high',desc:'Control Module Communication Bus A Off',causes:['CAN bus','Wiring','Module']},
  {code:'U0100',sys:'U',sev:'high',desc:'Lost Communication with ECM/PCM',causes:['ECM power','CAN wiring','ECM fault']},
  {code:'U0101',sys:'U',sev:'high',desc:'Lost Communication with TCM',causes:['TCM power','CAN','TCM fault']},
  {code:'U0102',sys:'U',sev:'high',desc:'Lost Communication with Transfer Case',causes:['4WD module','CAN']},
  {code:'U0121',sys:'U',sev:'high',desc:'Lost Communication with ABS Module',causes:['ABS power','CAN','ABS fault']},
  {code:'U0140',sys:'U',sev:'high',desc:'Lost Communication with Body Control',causes:['BCM power','CAN','BCM fault']},
  {code:'U0151',sys:'U',sev:'high',desc:'Lost Communication with Restraints (Airbag)',causes:['Airbag module','CAN']},
  {code:'U0164',sys:'U',sev:'high',desc:'Lost Communication with HVAC Control',causes:['HVAC module','CAN']},
  {code:'U0300',sys:'U',sev:'med',desc:'Software Incompatibility with ECM/PCM',causes:['Module software','Programming','CAN']},
  {code:'U0401',sys:'U',sev:'med',desc:'Invalid Data Received from ECM/PCM',causes:['CAN message','Module fault','Wiring']},
  {code:'U0415',sys:'U',sev:'med',desc:'Invalid Data from ABS Module',causes:['ABS','CAN message']},
  {code:'U0422',sys:'U',sev:'med',desc:'Invalid Data from Body Control',causes:['BCM','CAN message']},
  // Manufacturer-specific P1xxx codes (Ford/GM/Toyota/VW/BMW common)
  {code:'P1000',sys:'P',sev:'med',desc:'OBD System Readiness Test Not Complete (Ford)',causes:['Drive cycle incomplete','Keep driving']},
  {code:'P1030',sys:'P',sev:'med',desc:'HO2S Heater Control Circuit Open (Bank 1 Sensor 1)',causes:['O2 heater','Wiring','Fuse']},
  {code:'P1085',sys:'P',sev:'med',desc:'MAP Sensor Circuit High (Ford)',causes:['MAP sensor','Vacuum line','Wiring']},
  {code:'P1130',sys:'P',sev:'med',desc:'HO2S Heater Circuit Malfunction (Ford)',causes:['O2 heater','Wiring']},
  {code:'P1235',sys:'P',sev:'high',desc:'Throttle Position Sensor 1 Intermittent (Ford)',causes:['TPS','Throttle body','Wiring']},
  {code:'P1297',sys:'P',sev:'med',desc:'Cylinder Head Temperature Over Limit (Ford)',causes:['CHT sensor','Cooling','Thermostat']},
  {code:'P1335',sys:'P',sev:'med',desc:'Switch or Circuit for Cruise Control (Ford)',causes:['Cruise switch','Wiring','ECM']},
  {code:'P1456',sys:'P',sev:'low',desc:'EVAP Leak Detected Very Small Leak (Ford)',causes:['Gas cap seal','Purge valve','Vapor line']},
  {code:'P2101',sys:'P',sev:'high',desc:'Throttle Actuator Control Circuit Range (Ford)',causes:['Throttle body','Actuator','Wiring']},
  {code:'P2135',sys:'P',sev:'high',desc:'Throttle Position Sensor/TPS A/B Voltage Correlation (Ford)',causes:['Throttle body','TPS A/B','Wiring']},
  {code:'P2270',sys:'P',sev:'med',desc:'O2 Sensor Signal Stuck Lean (B1S1)',causes:['Vacuum leak','O2 sensor','Fuel trim']},
  {code:'P2563',sys:'P',sev:'med',desc:'Turbocharger Boost Control Position Sensor (VW/BMW)',causes:['Turbo actuator','Position sensor','Vacuum lines']},
  {code:'P2610',sys:'P',sev:'low',desc:'ECM/PCM Engine Off Timer Performance',causes:['ECM timer','Software','Battery drain']},
  {code:'P3000',sys:'P',sev:'high',desc:'Cylinder 1 Contribution/Balance Fault',causes:['Injector','Compression','Ignition']},
  {code:'P3006',sys:'P',sev:'high',desc:'Cylinder 6 Contribution/Balance Fault',causes:['Injector 6','Compression','Ignition']},
  {code:'P3016',sys:'P',sev:'med',desc:'Cylinder 6 Misfire Detected',causes:['Plug 6','Coil 6','Injector 6','Compression']},
  {code:'P3018',sys:'P',sev:'med',desc:'Cylinder 8 Misfire Detected',causes:['Plug 8','Coil 8','Injector 8']},
  {code:'P31xx',sys:'P',sev:'med',desc:'Misfire Cylinder Bank (GM/Chrysler)',causes:['Plug','Coil','Injector','Compression']},
  {code:'P3400',sys:'P',sev:'med',desc:'Cylinder 1 Deactivation System Performance (GM)',causes:['AFM/DOD system','Oil pressure','Solenoid']},
  {code:'P3401',sys:'P',sev:'med',desc:'Cylinder 3 Deactivation System Performance (GM)',causes:['AFM/DOD','Oil pressure']},
  {code:'P3420',sys:'P',sev:'med',desc:'Cylinder 4 Deactivation System Performance (GM)',causes:['AFM/DOD','Oil pressure']},
  {code:'P3440',sys:'P',sev:'med',desc:'Cylinder 5 Deactivation System Performance (GM)',causes:['AFM/DOD','Oil pressure']},
  {code:'P3490',sys:'P',sev:'med',desc:'Cylinder 7 Deactivation System Performance (GM)',causes:['AFM/DOD','Oil pressure']},
  {code:'P4000',sys:'P',sev:'high',desc:'Fuel Injector Circuit Malfunction (Bank 1)',causes:['Injector','Driver','Wiring']},
  {code:'P4003',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 1 (GM)',causes:['Injector 1','Wiring']},
  {code:'P4034',sys:'P',sev:'high',desc:'Injector Circuit Cylinder 4 (GM)',causes:['Injector 4','Wiring']},
  {code:'P4450',sys:'P',sev:'low',desc:'EVAP System Leak Detected Large (GM)',causes:['Gas cap','Purge valve','Lines']},
  {code:'P4451',sys:'P',sev:'low',desc:'EVAP System Leak Detected Small (GM)',causes:['Gas cap seal','Vapor line']},
  {code:'P5011',sys:'P',sev:'low',desc:'Throttle/Pedal Position/Learning Not Performed (VW)',causes:['Throttle adaptation','Battery disconnect','Idle relearn']},
  {code:'P5012',sys:'P',sev:'low',desc:'Idle Control System Malfunction (VW)',causes:['Idle valve','Throttle body','Vacuum']},
  {code:'P5023',sys:'P',sev:'med',desc:'Camshaft Position Sensor (Bank 1)',causes:['CMP sensor','Wiring','Timing']},
  {code:'P5024',sys:'P',sev:'med',desc:'Camshaft Position Sensor (Bank 2)',causes:['CMP sensor','Wiring']},
  {code:'P5031',sys:'P',sev:'med',desc:'Throttle Position Sensor Plausibility (VW)',causes:['TPS','Throttle body','Wiring']},
  {code:'P5047',sys:'P',sev:'med',desc:'Brake Light Switch (VW)',causes:['Brake switch','Wiring']},
  {code:'P5056',sys:'P',sev:'low',desc:'Reductant Tank Level Sensor (VW Diesel)',causes:['AdBlue sensor','Wiring']},
  {code:'P5082',sys:'P',sev:'med',desc:'Reductant Pump (VW Diesel)',causes:['AdBlue pump','Wiring','Fluid']},
  {code:'P5090',sys:'P',sev:'high',desc:'Turbocharger Wastegate Control (VW)',causes:['Wastegate','Actuator','Vacuum']},
  {code:'P5100',sys:'P',sev:'high',desc:'Fuel Pressure Sensor Range (VW Diesel)',causes:['Rail sensor','Wiring','Pump']},
  {code:'P5113',sys:'P',sev:'med',desc:'Throttle Actuator Control (VW)',causes:['Throttle body','Actuator']},
  {code:'P5123',sys:'P',sev:'med',desc:'Camshaft Position Sensor Range (VW)',causes:['CMP','Timing']},
  {code:'P5133',sys:'P',sev:'med',desc:'Exhaust Pressure Sensor (VW Diesel)',causes:['EGR pressure','DPF sensor','Wiring']},
  {code:'P5134',sys:'P',sev:'med',desc:'Exhaust Pressure Sensor Range (VW Diesel)',causes:['DPF sensor','Wiring']},
  {code:'P5150',sys:'P',sev:'med',desc:'NOx Sensor (VW Diesel)',causes:['NOx sensor','Wiring','AdBlue']},
  {code:'P5163',sys:'P',sev:'med',desc:'Fuel Rail Pressure Sensor (VW Diesel)',causes:['Rail sensor','Wiring','Pump']},
  {code:'P5188',sys:'P',sev:'med',desc:'Fuel Rail Pressure Plausibility (VW Diesel)',causes:['Rail sensor','Pump','Injector']},
  {code:'P5199',sys:'P',sev:'med',desc:'Rail Pressure Control (VW Diesel)',causes:['Rail control','Pump','Injector']},
  {code:'P5200',sys:'P',sev:'high',desc:'NOx Sensor Heater (VW Diesel)',causes:['NOx heater','Wiring','AdBlue']},
  {code:'P5219',sys:'P',sev:'high',desc:'Cylinder 1 Contribution (VW)',causes:['Injector','Compression','Ignition']},
  {code:'P522B',sys:'P',sev:'med',desc:'Fuel Injector Driver (VW)',causes:['Injector driver','Wiring','ECU']},
  {code:'P5250',sys:'P',sev:'med',desc:'Diesel Particulate Filter (DPF) (VW)',causes:['DPF','EGR','Exhaust leak']},
  {code:'P5260',sys:'P',sev:'med',desc:'DPF Efficiency Below Threshold (VW)',causes:['DPF','Ash','EGR']},
  {code:'P5299',sys:'P',sev:'med',desc:'EGR Valve Position Sensor (VW)',causes:['EGR valve','Sensor','Wiring']},
  {code:'P5300',sys:'P',sev:'med',desc:'EGR System Malfunction (VW)',causes:['EGR valve','DPF','Wiring']},
  {code:'P5310',sys:'P',sev:'med',desc:'EGR Valve Circuit (VW)',causes:['EGR valve','Wiring']},
  {code:'P5333',sys:'P',sev:'med',desc:'EGR Cooler Efficiency (VW Diesel)',causes:['EGR cooler','Coolant','DPF']},
  {code:'P536A',sys:'P',sev:'med',desc:'Exhaust Gas Temperature Sensor (VW)',causes:['EGT sensor','DPF','Wiring']},
  {code:'P5420',sys:'P',sev:'med',desc:'Diesel Exhaust Fluid (AdBlue) Quality (VW)',causes:['AdBlue quality','Contamination','Tank']},
  {code:'P5460',sys:'P',sev:'med',desc:'Fuel Level Sensor Range (VW)',causes:['Fuel sender','Wiring']},
  {code:'P5500',sys:'P',sev:'med',desc:'Vehicle Speed Sensor Plausibility (VW)',causes:['VSS','ABS','Wiring']},
  {code:'P5521',sys:'P',sev:'med',desc:'Pedal Position Sensor Plausibility (VW)',causes:['TPS','APP','Wiring']},
  {code:'P5562',sys:'P',sev:'med',desc:'Fuel Level Sensor Circuit (VW)',causes:['Fuel sender','Wiring']},
  {code:'P5600',sys:'P',sev:'med',desc:'Hybrid System Malfunction (VW)',causes:['Hybrid module','Battery','CAN']},
  {code:'P5620',sys:'P',sev:'med',desc:'Electric Motor Overtemperature (VW)',causes:['Motor','Cooling','Load']},
  {code:'P5630',sys:'P',sev:'med',desc:'Hybrid Battery System (VW)',causes:['Battery','BMS','CAN']},
  {code:'P5700',sys:'P',sev:'med',desc:'Transmission Control System (VW)',causes:['TCM','CAN','Wiring']},
  {code:'P5710',sys:'P',sev:'med',desc:'Transmission Control Module (VW)',causes:['TCM','Software','CAN']},
  {code:'P5720',sys:'P',sev:'med',desc:'Transmission Control System Performance (VW)',causes:['TCM','Sensors','Wiring']},
  {code:'P5800',sys:'P',sev:'med',desc:'Differential Lock Control (VW)',causes:['Diff lock','Actuator','Wiring']},
  {code:'P6000',sys:'P',sev:'med',desc:'Data Bus Error (VW)',causes:['CAN','Gateway','Module']},
  {code:'P6105',sys:'P',sev:'med',desc:'Turbocharger Boost Control (VW)',causes:['Turbo','Actuator','Vacuum']},
  {code:'P6115',sys:'P',sev:'med',desc:'Turbocharger Actuator Circuit (VW)',causes:['Turbo actuator','Wiring','Vacuum']},
  {code:'P6150',sys:'P',sev:'med',desc:'NOx Sensor Plausibility (VW Diesel)',causes:['NOx sensor','AdBlue','Wiring']},
  {code:'P6200',sys:'P',sev:'high',desc:'Injector 1 Circuit (VW Diesel)',causes:['Injector','Driver','Wiring']},
  {code:'P6210',sys:'P',sev:'high',desc:'Injector 2 Circuit (VW Diesel)',causes:['Injector','Driver','Wiring']},
  {code:'P6300',sys:'P',sev:'med',desc:'O2 Sensor Plausibility (VW)',causes:['O2 sensor','Wiring','Exhaust']},
  {code:'P6400',sys:'P',sev:'med',desc:'NOx Sensor Performance (VW Diesel)',causes:['NOx','AdBlue','Sensor']},
  {code:'P6500',sys:'P',sev:'med',desc:'Turbocharger Wastegate Plausibility (VW)',causes:['Wastegate','Actuator','Vacuum']},
  {code:'P6600',sys:'P',sev:'med',desc:'Clutch Actuator Circuit (VW DSG)',causes:['Clutch actuator','Wiring','TCM']},
  {code:'P6700',sys:'P',sev:'med',desc:'Transmission Control System (VW DSG)',causes:['TCM','CAN','Mechatronics']},
  {code:'P6800',sys:'P',sev:'med',desc:'Clutch Position Sensor (VW DSG)',causes:['Clutch sensor','Wiring']},
  {code:'P7000',sys:'P',sev:'high',desc:'Transmission Control System Range (VW)',causes:['TCM','Sensors','CAN']},
  {code:'P7100',sys:'P',sev:'med',desc:'Gear Shift Control Circuit (VW DSG)',causes:['Shift actuator','Wiring','TCM']},
  {code:'P7200',sys:'P',sev:'med',desc:'Transmission Friction Element (VW DSG)',causes:['Clutch','Mechatronics','TCM']},
  // Toyota / Honda / Nissan common manufacturer codes
  {code:'P0560',sys:'P',sev:'med',desc:'System Voltage Malfunction (Toyota)',causes:['Alternator','Battery','Wiring']},
  {code:'P0685',sys:'P',sev:'med',desc:'ECM/PCM Power Relay Control Circuit (Toyota)',causes:['Main relay','Wiring','ECU']},
  {code:'P0741',sys:'P',sev:'high',desc:'Torque Converter Clutch Circuit (Toyota)',causes:['TCC solenoid','Wiring','TCM']},
  {code:'P0840',sys:'P',sev:'med',desc:'Transmission Fluid Pressure Sensor/Switch A (Toyota)',causes:['Pressure sensor','Wiring','TCM']},
  {code:'P0841',sys:'P',sev:'med',desc:'Transmission Fluid Pressure Sensor/Switch B (Toyota)',causes:['Pressure sensor','Wiring','TCM']},
  {code:'P0949',sys:'P',sev:'med',desc:'Auto Shift Control Circuit Range/Performance (Toyota)',causes:['Auto trans','TCM','Wiring']},
  {code:'P0A80',sys:'P',sev:'med',desc:'Replace Hybrid/EV Battery Pack',causes:['Hybrid battery','BMS','Replace']},
  {code:'P0A85',sys:'P',sev:'med',desc:'Hybrid Battery Voltage System Isolation Fault',causes:['Battery isolation','BMS','Wiring']},
  {code:'P1A00',sys:'P',sev:'med',desc:'Hybrid/EV Battery Positive Contactor Circuit (Toyota)',causes:['Battery contactor','BMS','Wiring']},
  {code:'P1A80',sys:'P',sev:'high',desc:'Hybrid/EV Battery Voltage Isolation Fault',causes:['Battery isolation','BMS','Wiring']},
  {code:'P2F10',sys:'P',sev:'med',desc:'NOx Sensor Heater Circuit (Toyota)',causes:['NOx heater','Wiring']},
  {code:'P22FB',sys:'P',sev:'high',desc:'Nitrogen Oxides (NOx) Sensor Performance (Toyota)',causes:['NOx sensor','DPF','Wiring']},
  {code:'P2463',sys:'P',sev:'med',desc:'DPF Restriction — Soot Accumulation (Toyota)',causes:['DPF soot','EGR','Driving cycle']},
  {code:'P24A4',sys:'P',sev:'med',desc:'DPF Restriction — Ash Accumulation (Toyota)',causes:['DPF ash','Oil consumption','Replace DPF']},
  {code:'P2646',sys:'P',sev:'med',desc:'A/F Sensor 1 Heater Performance (Toyota)',causes:['AF sensor heater','Wiring']},
  {code:'P2647',sys:'P',sev:'med',desc:'A/F Sensor 2 Heater Performance (Toyota)',causes:['AF sensor heater','Wiring']},
  {code:'P2699',sys:'P',sev:'med',desc:'Reductant Tank Level Sensor Circuit (Toyota)',causes:['AdBlue sensor','Wiring','Tank']},
  {code:'P26B0',sys:'P',sev:'med',desc:'Reductant Pump Performance (Toyota)',causes:['AdBlue pump','Wiring','Fluid']},
  {code:'P3015',sys:'P',sev:'med',desc:'Cylinder 5 Misfire Detected (Toyota)',causes:['Plug 5','Coil 5','Injector 5']},
  {code:'P3017',sys:'P',sev:'med',desc:'Cylinder 7 Misfire Detected (Toyota)',causes:['Plug 7','Coil 7','Injector 7']},
  {code:'P3065',sys:'P',sev:'med',desc:'Cylinder 5 Misfire Detected (Honda)',causes:['Plug 5','Coil 5','Injector 5']},
  // Nissan / Subaru / Renault common codes
  {code:'P0070',sys:'P',sev:'med',desc:'Ambient Air Temperature Sensor (Nissan)',causes:['AAT sensor','Wiring']},
  {code:'P0071',sys:'P',sev:'med',desc:'Ambient Air Temperature Range (Nissan)',causes:['AAT sensor','Wiring']},
  {code:'P0189',sys:'P',sev:'med',desc:'Fuel Temperature Sensor A (Nissan)',causes:['Fuel temp sensor','Wiring']},
  {code:'P0550',sys:'P',sev:'med',desc:'Power Steering Pressure Sensor (Nissan)',causes:['PS sensor','Wiring','Pump']},
  {code:'P0657',sys:'P',sev:'med',desc:'Actuator Supply Voltage Circuit (Nissan)',causes:['Actuator power','Wiring','ECU']},
  {code:'P0725',sys:'P',sev:'high',desc:'Engine Speed Input Circuit (Nissan CVT)',causes:['Engine speed sensor','Wiring','TCM']},
  {code:'P0731',sys:'P',sev:'high',desc:'Gear 1 Incorrect Ratio (Nissan CVT)',causes:['CVT belt','TCM','Sensors']},
  {code:'P0845',sys:'P',sev:'med',desc:'Transmission Fluid Pressure Sensor C (Nissan)',causes:['Pressure sensor','Wiring']},
  {code:'P0961',sys:'P',sev:'high',desc:'Line Pressure Control Solenoid A (Nissan)',causes:['Pressure solenoid','Wiring','TCM']},
  {code:'P0973',sys:'P',sev:'med',desc:'Low/Reverse Pressure Control Solenoid (Nissan)',causes:['Solenoid','Wiring','TCM']},
  {code:'P2A00',sys:'P',sev:'med',desc:'NOx Sensor (Nissan Diesel)',causes:['NOx sensor','DPF','Wiring']},
  // Subaru / Renault / Mazda common codes
  {code:'P0011',sys:'P',sev:'med',desc:'Camshaft Position — Timing Over-Advanced (Subaru)',causes:['Timing chain','VVT solenoid','Oil pressure']},
  {code:'P0016',sys:'P',sev:'high',desc:'Crankshaft/Camshaft Position Correlation (Subaru)',causes:['Timing chain','CKP/CMP','Wiring']},
  {code:'P0480',sys:'P',sev:'med',desc:'Cooling Fan 1 Control Circuit (Renault)',causes:['Fan','Relay','Wiring']},
  {code:'P1AF9',sys:'P',sev:'med',desc:'Hybrid/EV Battery Contactor (Renault)',causes:['Battery contactor','BMS','Wiring']},
  {code:'P2AF9',sys:'P',sev:'med',desc:'Hybrid/EV Battery Voltage Isolation (Renault)',causes:['Battery isolation','BMS','Wiring']},
  // ── BMW / MINI (MSV90 DME/DDE + chassis) ──
  {code:'P0170',sys:'P',sev:'med',desc:'Fuel Trim Bank 1 Malfunction (BMW)',causes:['MAF','Fuel pressure','Injectors','Vacuum leak']},
  {code:'P0688',sys:'P',sev:'high',desc:'ECM/PCM Power Relay Control Circuit Open (BMW)',causes:['Main relay','ECU power supply','Wiring']},
  {code:'P12FF',sys:'P',sev:'high',desc:'Rail Pressure Too Low (BMW diesel)',causes:['HP pump','Rail sensor','Injectors','Fuel filter']},
  {code:'P20EE',sys:'P',sev:'high',desc:'SCR NOx Catalyst Efficiency (BMW diesel)',causes:['DPF/SCR','AdBlue system','NOx sensors','EGR']},
  // ── Mercedes-Benz ──
  {code:'P0299',sys:'P',sev:'med',desc:'Turbo Underboost (Mercedes)',causes:['Turbo','Wastegate','Charge pipes','Intercooler']},
  {code:'P16FE',sys:'P',sev:'high',desc:'High Pressure Fuel Pump (Mercedes)',causes:['HP pump','Fuel pressure','Cam follower']},
  {code:'P061B',sys:'P',sev:'med',desc:'Generator Position Sensor (Mercedes)',causes:['Crank sensor',' reluctor','Wiring']},
  // ── Audi / Porsche (EA888/PDK) ──
  {code:'P2004',sys:'P',sev:'med',desc:'Intake Manifold Runner Control Stuck Open (Audi)',causes:['IMRC flaps','Vacuum lines','Motor']},
  {code:'P2404',sys:'P',sev:'med',desc:'EGR System Performance (Audi diesel)',causes:['EGR valve','DPF','Differential pressure']},
  {code:'P17F1',sys:'P',sev:'med',desc:'Fuel Rail Pressure Too Low (Porsche)',causes:['HP pump','Rail sensor','Injectors']},
  {code:'P17C4',sys:'P',sev:'med',desc:'Fuel Rail Pressure Too High (Porsche)',causes:['Pressure regulator','Return line','Rail sensor']},
  {code:'P132F',sys:'P',sev:'med',desc:'Cylinder 1 Misfire at High Load (Porsche)',causes:['Ignition','Fuel pressure','Compression']},
  // ── Mazda (Skyactiv) ──
  {code:'P0010',sys:'P',sev:'high',desc:'Camshaft Position Actuator Circuit (Mazda)',causes:['VVT solenoid','Oil pressure','Timing chain']},
  {code:'P06DE',sys:'P',sev:'med',desc:'Fuel Pressure Too Low (Skyactiv)',causes:['Fuel pump','Filter','Pressure sensor','Pump control']},
  {code:'P06DD',sys:'P',sev:'med',desc:'Fuel Pressure Too High (Skyactiv)',causes:['Pressure regulator','Return line']},
  {code:'P21A0',sys:'P',sev:'med',desc:'Throttle Actuator Control (Mazda)',causes:['ETC motor','Throttle body','Wiring']},
  {code:'P250F',sys:'P',sev:'med',desc:'Engine Oil Level Sensor (Mazda)',causes:['Oil level sensor','Wiring','Oil condition']},
  // ── Mini / Fiat-Chrysler / Volvo ──
  {code:'P04DB',sys:'P',sev:'med',desc:'Crankcase Ventilation (Fiat/Chrysler)',causes:['PCV valve','Oil separator','Hoses']},
  {code:'P14C1',sys:'P',sev:'med',desc:'Fuel Injector 1 Circuit (Fiat)',causes:['Injector','Wiring','ECU driver']},
  {code:'P300A',sys:'P',sev:'med',desc:'Charge Air Cooler Efficiency (Volvo)',causes:['Intercooler','Charge pipes','Leaks']},
  // ── Hybrid/EV extra ──
  {code:'P0AA6',sys:'P',sev:'high',desc:'Hybrid Battery Voltage Isolation (Honda)',causes:['Battery pack','Inverter','Isolation monitor']},
  {code:'P0AC4',sys:'P',sev:'high',desc:'Hybrid Battery Voltage System (Honda)',causes:['Battery','DC-DC converter','Wiring']},
  {code:'P3100',sys:'P',sev:'high',desc:'HV Battery Pack Failure (Honda hybrid)',causes:['Battery modules','BMS','Cooling']},
  // ── Additional common manufacturer codes ──
  {code:'P062F',sys:'P',sev:'med',desc:'Internal Control Module Memory Performance',causes:['ECU memory','Software','Power supply']},
  // ── Hyundai / Kia (GDI + CVVD) ──
  {code:'P06C7',sys:'P',sev:'med',desc:'Oil Pressure Control (Hyundai)',causes:['Oil pump','Pressure sensor','Oil level']},
  {code:'P21C1',sys:'P',sev:'med',desc:'Throttle Actuator (Hyundai/Kia)',causes:['ETC','Throttle body','Wiring']},
  {code:'P25C1',sys:'P',sev:'med',desc:'EVAP Leak Detection (Hyundai)',causes:['Gas cap','EVAP lines','Purge valve']},
  // ── Land Rover / Jaguar (AJ-V8 / Ingenium) ──
  {code:'P2A1F',sys:'P',sev:'med',desc:'Hybrid/EV System (Jaguar)',causes:['Inverter','Battery','Wiring']},
  // ── Additional European common ──
  {code:'P17F0',sys:'P',sev:'med',desc:'Fuel Rail Pressure Sensor (Diesel)',causes:['Rail sensor','Wiring','Fuel pressure']},
  {code:'P24A0',sys:'P',sev:'med',desc:'Particulate Filter Efficiency (Diesel)',causes:['DPF','Exhaust','EGR','Sensors']},
  {code:'P3007',sys:'P',sev:'med',desc:'Control Module Performance (European)',causes:['ECU','Software','Power supply']},
  {code:'U0155',sys:'U',sev:'med',desc:'Lost Comm with Instrument Panel (European)',causes:['CAN','Cluster','Wiring']},
  // ── Suzuki / Mitsubishi ──
  {code:'P0509',sys:'P',sev:'med',desc:'Idle Air Control (Mitsubishi)',causes:['IAC','Throttle body','Vacuum']},
  {code:'P0850',sys:'P',sev:'med',desc:'Park/Neutral Switch (Suzuki)',causes:['P/N switch','Wiring','TCM']},
  {code:'P1510',sys:'P',sev:'med',desc:'Idle Air Control (Suzuki)',causes:['IAC','Vacuum','Throttle body']},
  // ── Peugeot / Citroen (DV6/DV4 diesel) ──
  {code:'P0271',sys:'P',sev:'med',desc:'Injector 1 Cylinder Balance (Peugeot)',causes:['Injector','Fuel pressure','ECU']},
  {code:'P2263',sys:'P',sev:'med',desc:'Turbo Boost System Performance (Peugeot)',causes:['Turbo actuator','Wastegate','Sensors']},
  {code:'P2458',sys:'P',sev:'med',desc:'EGS System Performance (Peugeot)',causes:['DPF','Exhaust','Sensors']},
  {code:'U1000',sys:'U',sev:'med',desc:'Manufacturer Specific Network (Peugeot)',causes:['CAN','Module','Wiring']},
  // ── Skoda / SEAT (EA189/EA288) ──
  {code:'P0087',sys:'P',sev:'high',desc:'Fuel Rail Pressure Too Low (Skoda)',causes:['HP pump','Fuel filter','Injectors']},
  {code:'P0088',sys:'P',sev:'high',desc:'Fuel Rail Pressure Too High (Skoda)',causes:['Pressure regulator','Return line','Rail sensor']},
  // ── Tesla / EV extras ──
  {code:'P0A7F',sys:'P',sev:'med',desc:'Hybrid Battery Pack Deterioration (EV)',causes:['Battery degradation','BMS']},
  {code:'P1B00',sys:'P',sev:'med',desc:'Battery Energy Control (EV)',causes:['BMS','Battery','Inverter']},
  {code:'P31A0',sys:'P',sev:'med',desc:'Battery Charger Performance (EV)',causes:['Charger','Onboard charger','Wiring']},
  {code:'U0293',sys:'U',sev:'med',desc:'Lost Comm with Hybrid Powertrain (EV)',causes:['CAN','Inverter','Wiring']},
  // ── Proton / Perodua (CamPro/Vivante) ──
  // ── Isuzu / Hino (4JK1/6WG1 diesel) ──
  {code:'P0093',sys:'P',sev:'high',desc:'Fuel System Leak Detected (Isuzu)',causes:['Fuel lines','Injector seals','Rail']},
  {code:'P0627',sys:'P',sev:'med',desc:'Fuel Pump Control (Isuzu)',causes:['Pump relay','ECU driver','Wiring']},
  // ── Chery / GWM / Geely ──
  // ── Body/chassis extras ──
  {code:'B1231',sys:'B',sev:'med',desc:'Passenger Airbag Circuit (Body)',causes:['Airbag','SRS','Wiring']},
  {code:'B2799',sys:'B',sev:'high',desc:'Security Access Denied (Body/Immo)',causes:['Key','Immobilizer','BCM','Antenna']},
  // ── Manufacturer-specific P1xxx codes ──
  {code:'P1125',sys:'P',sev:'med',desc:'Throttle Position Actuator (BMW)',causes:['ETC motor','Throttle body','Wiring']},
  {code:'P1171',sys:'P',sev:'med',desc:'Fuel Trim Malfunction (BMW)',causes:['MAF','Vacuum leak','Fuel pressure','Injectors']},
  {code:'P1180',sys:'P',sev:'med',desc:'Fuel Trim Adaptation (BMW)',causes:['Vacuum leak','MAF','Fuel pressure']},
  {code:'P12A9',sys:'P',sev:'med',desc:'Fuel Pressure Too Low (BMW diesel)',causes:['HP pump','Rail','Fuel filter','Injectors']},
  {code:'P1359',sys:'P',sev:'high',desc:'Crank/Cam Actuator (BMW)',causes:['VVT solenoid','Oil pressure','Timing chain']},
  {code:'P1500',sys:'P',sev:'med',desc:'Fuel Pump Relay (BMW)',causes:['Relay','ECU driver','Wiring']},
  {code:'P150A',sys:'P',sev:'med',desc:'Oil Level Sensor (BMW)',causes:['Oil sensor','Wiring','Oil condition']},
  {code:'P1520',sys:'P',sev:'med',desc:'Clutch Position Sensor (BMW)',causes:['Clutch switch','Wiring','TCM']},
  {code:'P1BAD',sys:'P',sev:'med',desc:'Battery Energy Control (BMW hybrid)',causes:['Battery','Inverter','BMS']},
  {code:'P1BA9',sys:'P',sev:'med',desc:'High Voltage Battery (BMW)',causes:['Battery pack','BMS','Cooling']},
  {code:'P240C',sys:'P',sev:'med',desc:'EVAP System (BMW)',causes:['Gas cap','EVAP lines','Purge valve']},
  {code:'P2619',sys:'P',sev:'med',desc:'CAN Message (BMW)',causes:['CAN bus','Module','Coding']},
  {code:'P2A80',sys:'P',sev:'med',desc:'Hybrid System (BMW)',causes:['Inverter','Battery','Wiring']},
  {code:'P3019',sys:'P',sev:'med',desc:'Transmission Clutch (BMW)',causes:['Clutch pack','TCM','Oil pressure']},
  {code:'U1104',sys:'U',sev:'med',desc:'CAN Invalid Data (BMW)',causes:['CAN bus','Module','Coding']},
  {code:'U1120',sys:'U',sev:'med',desc:'Lost Comm with Instrument (BMW)',causes:['CAN','Cluster','Wiring']},
  {code:'U1122',sys:'U',sev:'med',desc:'Lost Comm with HVAC (BMW)',causes:['CAN','HVAC module','Wiring']},
  {code:'U1131',sys:'U',sev:'med',desc:'Lost Comm with Light module (BMW)',causes:['CAN','Light module','Wiring']},
  {code:'U3000',sys:'U',sev:'med',desc:'Control Module Internal (BMW)',causes:['Module fault','Power supply','Coding']},
  // ── Mercedes P1xxx ──
  {code:'P1A88',sys:'P',sev:'med',desc:'Hybrid Battery (Mercedes)',causes:['Battery','BMS','Inverter']},
  {code:'P2BAA',sys:'P',sev:'med',desc:'SCR NOx (Mercedes diesel)',causes:['DPF','AdBlue','NOx sensors']},
  {code:'P3027',sys:'P',sev:'med',desc:'Cylinder Cut-off (Mercedes diesel)',causes:['Injector','Fuel pressure','ECU']},
  {code:'U0C00',sys:'U',sev:'med',desc:'Lost Comm with Camera (Mercedes)',causes:['CAN','Camera','Wiring']},
  {code:'U0212',sys:'U',sev:'med',desc:'Lost Comm with EPS (Mercedes)',causes:['CAN','EPS module','Wiring']},
  {code:'U1110',sys:'U',sev:'med',desc:'CAN Timeout (Mercedes)',causes:['CAN bus','Module','Wiring']},
  // ── Audi P1xxx ──
  {code:'P17FF',sys:'P',sev:'med',desc:'Fuel Pressure (Audi diesel)',causes:['HP pump','Rail','Injectors']},
  {code:'P246F',sys:'P',sev:'med',desc:'DPF Restriction (Audi)',causes:['DPF','Exhaust','Sensors']},
  {code:'P3013',sys:'P',sev:'med',desc:'Cylinder Cut-off (Audi diesel)',causes:['Injector','Fuel','ECU']},
  {code:'P309D',sys:'P',sev:'med',desc:'Hybrid System (Audi)',causes:['Battery','Inverter','BMS']},
  // ── VW / Skoda P1xxx ──
  {code:'P12C9',sys:'P',sev:'med',desc:'Fuel Pressure (VW diesel)',causes:['HP pump','Rail','Fuel filter']},
  {code:'P229E',sys:'P',sev:'med',desc:'NOx Catalyst (VW diesel)',causes:['SCR','AdBlue','NOx sensors','DPF']},
  {code:'P3076',sys:'P',sev:'med',desc:'Cylinder Cut-off (VW diesel)',causes:['Injector','Fuel','ECU']},
  {code:'P300F',sys:'P',sev:'med',desc:'ECU Performance (VW)',causes:['ECU','Software','Power']},
  {code:'P3022',sys:'P',sev:'med',desc:'Trans Shift (VW)',causes:['TCM','Mechatronic','Oil pressure']},
  {code:'U0462',sys:'U',sev:'med',desc:'Invalid Data (VW)',causes:['CAN','Module','Coding']},
  // ── Ford P1xxx specific ──
  {code:'P1101',sys:'P',sev:'high',desc:'MAF Sensor (Ford)',causes:['MAF','Wiring','Air filter']},
  {code:'P1131',sys:'P',sev:'med',desc:'Lack of HO2S During Drive (Ford)',causes:['O2 sensor','Catalyst','Exhaust leak']},
  {code:'P1168',sys:'P',sev:'med',desc:'Fuel Trim (Ford)',causes:['Vacuum leak','MAF','Fuel pressure']},
  {code:'P1233',sys:'P',sev:'med',desc:'Fuel Pump Driver (Ford)',causes:['Fuel pump relay','ECU','Wiring']},
  {code:'P1285',sys:'P',sev:'med',desc:'Cylinder Head Temp Sensor (Ford)',causes:['CHT sensor','Wiring','Thermostat']},
  {code:'P1442',sys:'P',sev:'med',desc:'EVAP Purge (Ford)',causes:['Purge valve','EVAP lines','Charcoal canister']},
  {code:'P1501',sys:'P',sev:'med',desc:'Idle Speed (Ford)',causes:['IAC','Throttle body','Vacuum leak']},
  {code:'P1504',sys:'P',sev:'med',desc:'Idle Speed Control (Ford)',causes:['IAC','Throttle body','Vacuum']},
  {code:'P1514',sys:'P',sev:'med',desc:'Intake Cam Timing (Ford)',causes:['VCT solenoid','Oil pressure','Timing chain']},
  {code:'P1516',sys:'P',sev:'med',desc:'Intake Cam Timing (Ford)',causes:['VCT','Oil pressure','Timing']},
  {code:'P1519',sys:'P',sev:'med',desc:'Camshaft Timing (Ford)',causes:['VCT solenoid','Oil pressure','Timing chain']},
  {code:'P1565',sys:'P',sev:'med',desc:'Cruise Control (Ford)',causes:['Cruise module','Brake switch','Wiring']},
  {code:'P1604',sys:'P',sev:'med',desc:'Start Error Memory Clear (Ford)',causes:['ECU','Power supply']},
  {code:'P1650',sys:'P',sev:'med',desc:'PSID Output Circuit (Ford)',causes:['PSID module','Wiring']},
  // ── GM P1xxx specific ──
  {code:'P1100',sys:'P',sev:'med',desc:'MAP/BARO Sensor (GM)',causes:['MAP sensor','Wiring','Vacuum']},
  {code:'P1120',sys:'P',sev:'med',desc:'TP Sensor Range (GM)',causes:['Throttle position','Wiring','ECU']},
  {code:'P125C',sys:'P',sev:'med',desc:'Coolant Fan Control (GM)',causes:['Fan relay','Coolant temp','Wiring']},
  {code:'P1441',sys:'P',sev:'med',desc:'EVAP System (GM)',causes:['EVAP','Purge valve','Charcoal canister']},
  {code:'P1540',sys:'P',sev:'med',desc:'Vehicle Speed Sensor (GM)',causes:['VSS','Wiring','TCM']},
  {code:'P1560',sys:'P',sev:'med',desc:'Cruise Control (GM)',causes:['Cruise module','Brake switch','Wiring']},
  {code:'P1585',sys:'P',sev:'med',desc:'Cruise Vehicle Speed (GM)',causes:['VSS','Cruise module','Wiring']},
  {code:'P1605',sys:'P',sev:'med',desc:'Loss of COMM with PCM (GM)',causes:['PCM','CAN','Wiring']},
  {code:'P1610',sys:'P',sev:'med',desc:'Loss of COMM with ECM (GM)',causes:['ECM','CAN','Wiring']},
  {code:'P1636',sys:'P',sev:'med',desc:'Trans Control Module (GM)',causes:['TCM','CAN','Wiring']},
  {code:'P1670',sys:'P',sev:'med',desc:'Trans Friction Element (GM)',causes:['Transmission','Solenoid','Clutch']},
  {code:'P1810',sys:'P',sev:'med',desc:'Torque Converter Clutch (GM)',causes:['Torque converter','TCM','Oil pressure']},
  // ── P2xxx — OBD Mode 06 / advanced emissions ──
  {code:'P2000',sys:'P',sev:'med',desc:'NOx Trap Efficiency (Mode 06)',causes:['NOx trap','DPF','EGR']},
  {code:'P2001',sys:'P',sev:'med',desc:'NOx Trap Performance (Mode 06)',causes:['NOx trap','Sensors','DPF']},
  {code:'P2010',sys:'P',sev:'med',desc:'Intake Manifold Runner Control (Mode 06)',causes:['IMRC','Vacuum','Motor']},
  {code:'P2013',sys:'P',sev:'med',desc:'NOx Sensor Heater (Mode 06)',causes:['NOx sensor','Heater circuit','Wiring']},
  {code:'P2015',sys:'P',sev:'med',desc:'NOx Sensor (Mode 06)',causes:['NOx sensor','Wiring','Exhaust']},
  {code:'P201C',sys:'P',sev:'med',desc:'Particulate Sensor (Mode 06)',causes:['Soot sensor','DPF','Exhaust']},
  {code:'P2020',sys:'P',sev:'med',desc:'DPF Differential Pressure (Mode 06)',causes:['DPF','Pressure sensor','Exhaust']},
  {code:'P202D',sys:'P',sev:'med',desc:'EGR Cooler Efficiency (Mode 06)',causes:['EGR cooler','Coolant','Exhaust']},
  {code:'P2031',sys:'P',sev:'med',desc:'NOx Sensor Range (Mode 06)',causes:['NOx sensor','Wiring','Exhaust']},
  {code:'P2035',sys:'P',sev:'med',desc:'NOx Sensor Signal (Mode 06)',causes:['NOx sensor','Wiring','ECU']},
  {code:'P204C',sys:'P',sev:'med',desc:'NOx Sensor Heater (Mode 06)',causes:['NOx sensor','Heater','Wiring']},
  {code:'P205B',sys:'P',sev:'med',desc:'Particulate Matter Sensor (Mode 06)',causes:['Soot sensor','DPF','Exhaust']},
  {code:'P2066',sys:'P',sev:'med',desc:'NOx Catalyst Efficiency (Mode 06)',causes:['SCR','AdBlue','NOx sensors']},
  {code:'P207F',sys:'P',sev:'med',desc:'Reductant Tank Level (Mode 06)',causes:['AdBlue tank','Sensor','Pump']},
  {code:'P20C8',sys:'P',sev:'med',desc:'AdBlue/Doser (Mode 06)',causes:['AdBlue doser','Pump','NOx']},
  {code:'P2122',sys:'P',sev:'med',desc:'Throttle Position Low (Mode 06)',causes:['TPS','Wiring','ECU']},
  {code:'P2127',sys:'P',sev:'med',desc:'Throttle Position High (Mode 06)',causes:['TPS','Wiring','ECU']},
  {code:'P2179',sys:'P',sev:'med',desc:'System Too Lean (Mode 06)',causes:['Vacuum leak','MAF','Fuel pressure']},
  {code:'P2187',sys:'P',sev:'med',desc:'System Too Lean (Mode 06)',causes:['Vacuum leak','Fuel trim','MAF']},
  {code:'P2299',sys:'P',sev:'med',desc:'NOx Catalyst Efficiency (Mode 06)',causes:['SCR','AdBlue','NOx sensors','DPF']},
  {code:'P2BFF',sys:'P',sev:'med',desc:'Hybrid/EV Battery (Mode 06)',causes:['Battery','BMS','Inverter']},
  {code:'P3008',sys:'P',sev:'med',desc:'ECU Performance (Mode 06)',causes:['ECU','Software','Power']},
  // ── C-codes: Chassis (brakes/steering/suspension/ABS) ──
  {code:'C0241',sys:'C',sev:'med',desc:'Wheel Speed Sensor Input (ABS)',causes:['WSS','Tone ring','Wiring']},
  {code:'C0265',sys:'C',sev:'med',desc:'EBCM Circuit (ABS)',causes:['EBCM','Wiring','Power']},
  {code:'C0401',sys:'C',sev:'med',desc:'Rear Wheel Speed Sensor (ABS)',causes:['WSS','Tone ring','Wiring']},
  {code:'C0561',sys:'C',sev:'med',desc:'System Disabled Info (ABS)',causes:['ABS module','Wiring','Coding']},
  {code:'C1100',sys:'C',sev:'med',desc:'EC/ABS Motor Relay (ABS)',causes:['Motor relay','ABS module','Wiring']},
  {code:'C1232',sys:'C',sev:'med',desc:'TPMS Sensor (ABS)',causes:['TPMS','Sensor','Module']},
  {code:'C1235',sys:'C',sev:'med',desc:'TPMS Sensor ID (ABS)',causes:['TPMS','Sensor','Module']},
  {code:'C2200',sys:'C',sev:'med',desc:'ABS Module (Chassis)',causes:['ABS module','Power','Coding']},
  // ── U-codes: Network (module comms) ──
  {code:'U0200',sys:'U',sev:'med',desc:'Left Front Door Module (Network)',causes:['Door module','CAN','Wiring']},
  {code:'U0235',sys:'U',sev:'med',desc:'Side Impact Sensor (Network)',causes:['SRS','CAN','Wiring']},
  // ── B-codes: Body (lighting/wipers/seats/doors/climate) ──
  {code:'B1477',sys:'B',sev:'med',desc:'ABS Module Comm (Body)',causes:['ABS','CAN','BCM']},
  {code:'B1481',sys:'B',sev:'med',desc:'Brake Pressure Sensor (Body)',causes:['Brake sensor','Wiring','BCM']},
  {code:'B14B0',sys:'B',sev:'med',desc:'Door Lock Circuit (Body)',causes:['Door lock','Actuator','Wiring']},
  {code:'B1D17',sys:'B',sev:'med',desc:'Light Switch (Body)',causes:['Light switch','Wiring','BCM']},
  {code:'B2015',sys:'B',sev:'med',desc:'Sunroof Circuit (Body)',causes:['Sunroof','Motor','Wiring']},
  {code:'B2142',sys:'B',sev:'med',desc:'Door Handle Switch (Body)',causes:['Door handle','Wiring','BCM']},
  {code:'B2298',sys:'B',sev:'med',desc:'Wiper Motor (Body)',causes:['Wiper motor','Switch','Wiring']},
  {code:'B2581',sys:'B',sev:'med',desc:'Power Seat (Body)',causes:['Seat motor','Switch','Wiring']},
  {code:'B2960',sys:'B',sev:'med',desc:'Ambient Temp Sensor (Body)',causes:['Temp sensor','Wiring','BCM']},
  // ── Chinese EV / Hybrid brands ──
  // BYD (Blade/BYD Han/Tang — e-platform 3.0)
  // NIO / XPeng / Li Auto (NIO EP9, XPeng G9, Li L9)
  {code:'P31BF',sys:'P',sev:'med',desc:'Battery Charger (NIO/XPeng)',causes:['Charger','OBC','Wiring']},
  // Geely / Chery EV / Zeekr (SEA-M / EEA architectures)
  // Hybrid-specific (Toyota/Lexus/Honda/Hyundai)
  {code:'P3125',sys:'P',sev:'med',desc:'Hybrid Battery Current Sensor (Toyota)',causes:['Current sensor','Wiring','BMS']},
  // EV charging / thermal
  {code:'P0AC1',sys:'P',sev:'med',desc:'Battery Voltage System (EV)',causes:['Battery','DC-DC','Wiring']},
  {code:'P0AC5',sys:'P',sev:'med',desc:'Battery Voltage Isolation (EV)',causes:['Battery','Isolation','BMS']},
  {code:'P0AFA',sys:'P',sev:'med',desc:'Hybrid/EV Powertrain (EV)',causes:['Inverter','Battery','Wiring']},
  {code:'P0AFE',sys:'P',sev:'med',desc:'Hybrid/EV Powertrain (EV)',causes:['Inverter','Battery','Wiring']},
  {code:'P31C0',sys:'P',sev:'med',desc:'DC-DC Converter (EV)',causes:['DC-DC','Battery','Wiring']},
  {code:'P31C1',sys:'P',sev:'med',desc:'DC-DC Converter (EV)',causes:['DC-DC','Battery','Wiring']},
  {code:'P31D0',sys:'P',sev:'med',desc:'EV Powertrain (EV)',causes:['Inverter','Battery','Wiring']},
  {code:'P31E1',sys:'P',sev:'med',desc:'EV Thermal System (EV)',causes:['Coolant pump','Radiator','Temp sensor']},
  {code:'P31E2',sys:'P',sev:'med',desc:'EV Thermal System (EV)',causes:['Coolant pump','Radiator','Temp sensor']},
  // ── U-codes: ADAS / EV modules ──
  {code:'U1121',sys:'U',sev:'med',desc:'Lost Comm Navigation (ADAS)',causes:['Nav','CAN','Wiring']},
  {code:'U1123',sys:'U',sev:'med',desc:'Lost Comm Audio (ADAS)',causes:['Audio','CAN','Wiring']},
  {code:'U1141',sys:'U',sev:'med',desc:'Lost Comm Restraints (ADAS)',causes:['SRS','CAN','Wiring']},
  {code:'U1146',sys:'U',sev:'med',desc:'Lost Comm Power Steering (ADAS)',causes:['EPS','CAN','Wiring']},
  {code:'U1151',sys:'U',sev:'med',desc:'Lost Comm Restraints 2 (ADAS)',causes:['SRS','CAN','Wiring']},
  {code:'U1160',sys:'U',sev:'med',desc:'Lost Comm Liftgate (ADAS)',causes:['Liftgate','CAN','Wiring']},
  // ── P0xxx — EV/Hybrid manufacturer codes ──
  {code:'P0A82',sys:'P',sev:'med',desc:'Replace Hybrid Battery Pack (EV)',causes:['Battery','BMS','Cooling']},
  {code:'P0B3D',sys:'P',sev:'med',desc:'Hybrid System (EV)',causes:['Battery','Inverter','BMS']},
  {code:'P3105',sys:'P',sev:'med',desc:'HV Battery Isolation (EV)',causes:['Battery','Isolation','BMS']},
  {code:'P31E3',sys:'P',sev:'med',desc:'EV Thermal System (EV)',causes:['Coolant pump','Radiator','Temp sensor']},
  {code:'P31E4',sys:'P',sev:'med',desc:'EV Thermal System (EV)',causes:['Coolant pump','Radiator','Temp sensor']},
  {code:'P31E5',sys:'P',sev:'med',desc:'EV Thermal System (EV)',causes:['Coolant pump','Radiator','Temp sensor']},
];

const SEV_COLOR = { high: 'red', med: 'yellow', low: 'green' };

// OBD-II code family classification → [familyKey, suggested PID to watch]
function dtcFamily(code) {
  const c = parseInt(code.slice(1), 16);
  const sys = code[0];
  if (sys !== 'P') return [sys === 'C' ? 'chassis' : sys === 'B' ? 'body' : 'network', ''];
  if (c >= 0x100 && c < 0x200) return ['sensors', '010C/010D/0105/010F'];
  if (c >= 0x200 && c < 0x300) return ['fuel', '010C/0111/0106'];
  if (c >= 0x300 && c < 0x400) return ['misfire', '010C/0104'];
  if (c >= 0x400 && c < 0x500) return ['emissions', '0106/0107/0141'];
  if (c >= 0x500 && c < 0x600) return ['idle', '010C/010D'];
  if (c >= 0x600 && c < 0x700) return ['computer', '—'];
  if (c >= 0x700 && c < 0x800) return ['transmission', '010C/010D'];
  if (c >= 0x800 && c < 0x900) return ['drivetrain', '010D'];
  if (c >= 0x900 && c < 0xA00) return ['hybrid', '010D'];
  if (c >= 0x1000) return ['manufacturer', '—'];
  return ['powertrain', '010C'];
}
const FAMILY_LABEL = {
  sensors: 'dtc.fam.sensors', fuel: 'dtc.fam.fuel', misfire: 'dtc.fam.misfire',
  emissions: 'dtc.fam.emissions', idle: 'dtc.fam.idle', computer: 'dtc.fam.computer',
  transmission: 'dtc.fam.transmission', drivetrain: 'dtc.fam.drivetrain',
  hybrid: 'dtc.fam.hybrid', manufacturer: 'dtc.fam.manufacturer',
  chassis: 'dtc.fam.chassis', body: 'dtc.fam.body', network: 'dtc.fam.network',
  powertrain: 'dtc.fam.powertrain',
};

// Symptom → keyword matcher (searches desc + causes)
const SYMPTOMS = [
  { key: 'overheat',  terms: ['coolant','overheat','temperature','thermostat','radiator','cooling'] },
  { key: 'rough',     terms: ['misfire','rough','idle','spark','ignition','injector','compression'] },
  { key: 'stall',     terms: ['stall','idle','speed control','cruise'] },
  { key: 'hesitation',terms: ['throttle','acceleration','fuel trim','pressure','turbo','boost'] },
  { key: 'smoke',     terms: ['o2','oxygen','catalyst','emission','fuel trim','injector','rich','lean'] },
  { key: 'drivability',terms: ['transmission','shift','gear','torque converter','clutch'] },
  { key: 'evap',      terms: ['evap','gas cap','purge','vapor','leak'] },
  { key: 'battery',   terms: ['battery','voltage','charging','alternator'] },
  { key: 'network',   terms: ['can','communication','lost','bus','module'] },
  { key: 'diesel',    terms: ['dpf','egr','adblue','reductant','nox','rail','particulate','scr'] },
];

// Diagnostic procedure templates per family — step keys + [labelKey, expectedValue]
const DTC_PROC = {
  sensors: {
    steps: ['proc.s1','proc.s2','proc.s3','proc.s4','proc.s5'],
    meas: [['proc.m.sig','0.5–4.5V sweeping'],['proc.m.vcc','5V ±0.2'],['proc.m.gnd','<0.1V']],
  },
  fuel: {
    steps: ['proc.f1','proc.f2','proc.f3','proc.f4'],
    meas: [['proc.m.press','3–5 bar (petrol)'],['proc.m.trim','±10% STFT/LTFT'],['proc.m.volt','13.5–14.5V']],
  },
  misfire: {
    steps: ['proc.mf1','proc.mf2','proc.mf3','proc.mf4'],
    meas: [['proc.m.comp','>180 psi per cyl'],['proc.m.ign','12–14 kV'],['proc.m.spc','±5% balance']],
  },
  emissions: {
    steps: ['proc.e1','proc.e2','proc.e3','proc.e4'],
    meas: [['proc.m.o2','0.1–0.9V switching'],['proc.m.lambda','1.00 ±0.05'],['proc.m.temp','80–95°C closed loop']],
  },
  idle: {
    steps: ['proc.i1','proc.i2','proc.i3','proc.i4'],
    meas: [['proc.m.vac','18–22 inHg idle'],['proc.m.rpm','700–900 rpm'],['proc.m.iac','0–100% duty']],
  },
  transmission: {
    steps: ['proc.t1','proc.t2','proc.t3','proc.t4'],
    meas: [['proc.m.fluid','Level + condition'],['proc.m.press','Spec per model'],['proc.m.temp','80–100°C']],
  },
  network: {
    steps: ['proc.n1','proc.n2','proc.n3','proc.n4'],
    meas: [['proc.m.term','60Ω CAN-H↔L'],['proc.m.wave','Differential ±2V'],['proc.m.pwr','Module 12V/5V']],
  },
  computer: {
    steps: ['proc.c1','proc.c2','proc.c3','proc.c4'],
    meas: [['proc.m.pwr','All supplies OK'],['proc.m.gnd','<0.1V all pins'],['proc.m.flash','Checksum valid']],
  },
  powertrain: {
    steps: ['proc.s1','proc.f1','proc.mf1','proc.c1'],
    meas: [['proc.m.volt','13.5–14.5V'],['proc.m.sig','Within spec'],['proc.m.gnd','<0.1V']],
  },
};

/* manufacturer alias groups — GM/Ford/Toyota etc. share code families */
const MK_GROUPS = [
  ['ford','lincoln','mercury'],
  ['chevrolet','gmc','buick','cadillac','geo','oldsmobile','pontiac','saturn','hummer','mercury'],
  ['toyota','lexus'],['honda','acura'],['nissan','infiniti'],
  ['bmw','mini'],['jaguar','landrover'],['chrysler','dodge','jeep','ram','plymouth'],
  ['audi','volkswagen'],['seat','skoda'],['opel','vauxhall'],['mercedesbenz','mercedes'],
];
const mkNorm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
function mkMatchesVehicle(mk) {
  const veh = BF.vehicle && BF.vehicle();
  const vm = mkNorm(veh && veh.make);
  if (!vm) return false;
  const mm = mkNorm(mk);
  if (mm === vm || mm.includes(vm) || vm.includes(mm)) return true;
  return MK_GROUPS.some(g => g.includes(mm) && g.includes(vm));
}

function page_dtcs(root) {
  const wrap = el('div');

  const head = card(t('dtc.title'), '⚠️');
  head.appendChild(el('div', 'muted mb', t('dtc.subtitle')));
  const f = el('div', 'form-row cols-3');
  const q = document.createElement('input');
  q.id = 'dtcSearch'; q.placeholder = t('dtc.search');
  const sys = document.createElement('select');
  sys.innerHTML = `<option value="">${t('dtc.all')}</option><option value="P">${t('dtc.systems.P')}</option><option value="C">${t('dtc.systems.C')}</option><option value="B">${t('dtc.systems.B')}</option><option value="U">${t('dtc.systems.U')}</option>`;
  const sev = document.createElement('select');
  sev.innerHTML = `<option value="">${t('dtc.system')} — ${t('common.all')}</option><option value="high">${t('dtc.severity.high')}</option><option value="med">${t('dtc.severity.med')}</option><option value="low">${t('dtc.severity.low')}</option>`;
  const symp = document.createElement('select');
  symp.innerHTML = `<option value="">${t('dtc.symptom')} — ${t('common.all')}</option>` +
    SYMPTOMS.map(s => `<option value="${s.key}">${t('dtc.sym.' + s.key)}</option>`).join('');
  const srt = document.createElement('select');
  srt.innerHTML = `<option value="code">${t('dtc.sort.code')}</option><option value="sev">${t('dtc.sort.sev')}</option><option value="sys">${t('dtc.sort.sys')}</option>`;
  const mkf = document.createElement('select');
  const mkList = [...new Set(DTC_DB.filter(d => d.mk).map(d => d.mk))].sort();
  mkf.innerHTML = `<option value="">${t('vin.make')} — ${t('common.all')}</option>` +
    `<option value="__veh">🚗 ${esc(t('dtc.vehRel'))}</option>` +
    mkList.map(m => `<option value="${esc(m)}">${esc(m)}</option>`).join('');
  const expBtn = el('button', 'btn sm', `📥 ${t('common.export')}`);
  const prtBtn = el('button', 'btn sm', '🖨');
  const qr = el('div'); qr.appendChild(q);
  const sr = el('div'); sr.innerHTML = `<label class="fld">${t('dtc.system')}</label>`; sr.appendChild(sys);
  const vr = el('div'); vr.innerHTML = `<label class="fld">Severity</label>`; vr.appendChild(sev);
  const spr = el('div'); spr.innerHTML = `<label class="fld">${t('dtc.symptom')}</label>`; spr.appendChild(symp);
  const sor = el('div'); sor.innerHTML = `<label class="fld">${t('dtc.sort.label')}</label>`; sor.appendChild(srt);
  const mkr = el('div'); mkr.innerHTML = `<label class="fld">${t('vin.make')}</label>`; mkr.appendChild(mkf);
  const expWrap = el('div', 'flex gap8'); expWrap.appendChild(expBtn); expWrap.appendChild(prtBtn);
  f.appendChild(qr); f.appendChild(sr); f.appendChild(vr); f.appendChild(spr); f.appendChild(sor); f.appendChild(mkr); f.appendChild(expWrap);
  head.appendChild(f);
  const cnt = el('div', 'muted mb'); cnt.id = 'dtcCount';
  head.appendChild(cnt);
  const stats = el('div', 'flex gap8 wrap mb'); stats.id = 'dtcStats';
  head.appendChild(stats);
  expBtn.onclick = () => {
    const query = q.value.trim().toUpperCase();
    const fs = sys.value, fv = sev.value, fm = mkf.value;
    const res = DTC_DB.filter(d => {
      if (fs && d.sys !== fs) return false;
      if (fv && d.sev !== fv) return false;
      if (fm === '__veh') { if (d.mk && !mkMatchesVehicle(d.mk)) return false; }
      else if (fm && d.mk !== fm) return false;
      if (query && !(d.code.includes(query) || d.desc.toUpperCase().includes(query))) return false;
      return true;
    });
    downloadCSV('dtc_library.csv',
      ['Code','System','Severity','Make','Description','Causes'],
      res.map(d => [d.code, d.sys, d.sev, d.mk || '', d.desc, (d.causes || []).join('; ')]));
    toast(t('toast.exported'));
  };
  prtBtn.onclick = () => {
    const query = q.value.trim().toUpperCase();
    const fs = sys.value, fv = sev.value, fm = mkf.value;
    const res = DTC_DB.filter(d => {
      if (fs && d.sys !== fs) return false;
      if (fv && d.sev !== fv) return false;
      if (fm === '__veh') { if (d.mk && !mkMatchesVehicle(d.mk)) return false; }
      else if (fm && d.mk !== fm) return false;
      if (query && !(d.code.includes(query) || d.desc.toUpperCase().includes(query))) return false;
      return true;
    });
    BFReport.open({
      title: t('dtc.library') || 'DTC Library', tag: 'DTC',
      reportNo: 'DTC-' + res.length,
      meta: [
        ['Query', esc(query || '—')],
        ['System', esc(fs || t('dtc.all'))],
        ['Severity', esc(fv || t('dtc.all'))],
      ].filter(([, v]) => v && v !== '—'),
      summary: [{ label: t('dtc.codes') || 'Codes', value: res.length, tone: 'blue' }],
      sections: [{
        icon: '⚠️', title: t('dtc.library') || 'DTC Library',
        body: BFReport.table(
          [t('dtc.col.code') || 'Code', t('dtc.col.system') || 'System', t('dtc.col.severity') || 'Severity', 'Make', t('dtc.col.description') || 'Description', t('dtc.col.causes') || 'Causes'],
          res.map(d => [
            `<span class="doc-code">${d.code}</span>`, d.sys,
            BFReport.badge(t('dtc.severity.' + d.sev) || d.sev, d.sev === 'high' ? 'red' : d.sev === 'med' ? 'amber' : 'gray'),
            esc(d.mk || '—'), esc(d.desc), esc((d.causes || []).join('; ')),
          ])),
      }],
    });
  };
  wrap.appendChild(head);

  const listCard = card('', '📋');
  listCard.id = 'dtcList';
  wrap.appendChild(listCard);
  root.appendChild(wrap);

  let expanded = null;

  let seenOnly = false;
  function seenCodes() {
    const s = new Set();
    BF.store.get('dtcHistory', []).forEach(h => (h.codes || []).forEach(c => s.add(c.code)));
    return s;
  }

  const SEV_ORD = { high: 0, med: 1, low: 2 };
  function render() {
    const query = q.value.trim().toUpperCase();
    const fs = sys.value, fv = sev.value, fy = symp.value, fm = mkf.value;
    const sym = SYMPTOMS.find(s => s.key === fy);
    const seen = seenCodes();
    const res = DTC_DB.filter(d => {
      if (seenOnly && !seen.has(d.code)) return false;
      if (fs && d.sys !== fs) return false;
      if (fv && d.sev !== fv) return false;
      if (fm === '__veh') { if (d.mk && !mkMatchesVehicle(d.mk)) return false; }
      else if (fm && d.mk !== fm) return false;
      if (sym) {
        const hay = (d.desc + ' ' + (d.causes || []).join(' ')).toLowerCase();
        if (!sym.terms.some(term => hay.includes(term))) return false;
      }
      if (query && !(d.code.includes(query) || d.desc.toUpperCase().includes(query))) return false;
      return true;
    });
    // sort
    const mode = srt.value;
    res.sort((a, b) => mode === 'sev' ? (SEV_ORD[a.sev] - SEV_ORD[b.sev] || a.code.localeCompare(b.code))
      : mode === 'sys' ? (a.sys.localeCompare(b.sys) || a.code.localeCompare(b.code))
      : a.code.localeCompare(b.code));
    document.getElementById('dtcCount').textContent =
      `${res.length} ${t('dtc.found')} / ${DTC_DB.length} ${t('dtc.count')}`;
    // stats bar: my codes + counts per system + family coverage
    const myN = DTC_DB.filter(d => seen.has(d.code)).length;
    const sysN = {};
    DTC_DB.forEach(d => sysN[d.sys] = (sysN[d.sys] || 0) + 1);
    const famN = {};
    DTC_DB.forEach(d => { const f = dtcFamily(d.code)[0]; famN[f] = (famN[f] || 0) + 1; });
    const st = document.getElementById('dtcStats');
    st.innerHTML = `<button class="chip ${seenOnly ? 'on' : ''}" data-seen="1">${t('dtc.seenOnly')} ${myN ? `<b>${myN}</b>` : ''}</button>` +
      `<span class="badge blue">Σ ${DTC_DB.length}</span>` +
      Object.keys(sysN).sort().map(k => `<span class="badge ${k === 'P' ? 'red' : k === 'C' ? 'orange' : k === 'B' ? 'purple' : 'blue'}">${k}: ${sysN[k]}</span>`).join('');
    // family coverage chips (top 8) — click to jump to first code of that family
    const famTop = Object.entries(famN).sort((a, b) => b[1] - a[1]).slice(0, 8);
    st.parentNode.querySelectorAll('[data-famrow]').forEach(x => x.remove());
    if (famTop.length) {
      const fc = document.createElement('div');
      fc.className = 'flex gap8 wrap mb'; fc.dataset.famrow = '1'; fc.style.marginTop = '6px';
      fc.innerHTML = famTop.map(([f, n]) =>
        `<button class="chip" data-fam="${f}" style="font-size:10.5px">${esc(t(FAMILY_LABEL[f] || f))} <b>${n}</b></button>`).join('');
      fc.querySelectorAll('[data-fam]').forEach(b => b.onclick = () => {
        const fam = b.dataset.fam;
        const first = DTC_DB.find(d => dtcFamily(d.code)[0] === fam);
        if (first) { q.value = ''; expanded = first.code; render(); }
      });
      st.parentNode.insertBefore(fc, st.nextSibling);
    }
    st.querySelectorAll('[data-seen]').forEach(b => b.onclick = () => { seenOnly = !seenOnly; render(); });
    const c = document.getElementById('dtcList');
    c.innerHTML = `<h3><span class="ico">📋</span>DTC ${t('dtc.title')}</h3>`;
    if (!res.length) { c.innerHTML += `<div class="muted">${t('dtc.noResults')}</div>`; return; }
    // show max 100 for perf
    const show = res.slice(0, 100);
    c.appendChild(table(
      ['DTC', t('common.description'), t('dtc.system'), 'Severity', 'MIL', '', ''],
      show.map(d => [
        `<span class="mono badge ${d.sys === 'P' ? 'red' : d.sys === 'C' ? 'orange' : d.sys === 'B' ? 'purple' : 'blue'}">${d.code}</span>`,
        esc(d.desc) + (d.mk ? ` <span class="badge purple" style="font-size:9px">${esc(d.mk)}</span>` : ''),
        `<span class="badge blue">${t('dtc.systems.' + d.sys)}</span>`,
        `<span class="badge ${SEV_COLOR[d.sev]}">${t('dtc.severity.' + d.sev)}</span>`,
        d.sev !== 'low' ? `<span class="badge red" title="${t('dtc.milTip')}">🔴</span>` : `<span class="muted">—</span>`,
        seen.has(d.code) ? `<span class="badge green" title="${t('dtc.seenBadge')}">✓</span>` : '',
        `<button class="btn sm" data-code="${d.code}">+</button>`
      ])
    ));
    c.querySelectorAll('[data-code]').forEach(b => {
      b.onclick = () => {
        const code = b.dataset.code;
        expanded = expanded === code ? null : code;
        showDetail();
      };
    });
    showDetail();
  }

  function showDetail() {
    const c = document.getElementById('dtcList');
    const old = c.querySelector('.dtc-detail');
    if (old) old.remove();
    if (!expanded) return;
    const d = DTC_DB.find(x => x.code === expanded);
    if (!d) return;
    const det = el('div', 'card dtc-detail mt');
    det.style.borderColor = 'var(--accent)';
    const [fam, pidHint] = dtcFamily(d.code);
    det.innerHTML = `
      <div class="flex between center mb">
        <b class="mono" style="font-size:16px">${d.code}</b>
        <span class="flex gap8">
          ${d.mk ? `<span class="badge purple">${esc(d.mk)}</span>` : ''}
          <span class="badge blue">${t(FAMILY_LABEL[fam] || 'dtc.fam.powertrain')}</span>
          <span class="badge ${SEV_COLOR[d.sev]}">${t('dtc.severity.' + d.sev)}</span>
        </span>
      </div>
      <div style="font-size:14px;margin-bottom:10px">${esc(d.desc)}</div>
      <div class="muted" style="font-size:12px;margin-bottom:4px">${t('dtc.causes')}:</div>
      <ul style="margin-inline-start:18px;font-size:13px">
        ${d.causes.map(x => `<li>${esc(x)}</li>`).join('')}
      </ul>
      ${(() => {
        const p = DTC_PROC[fam];
        if (!p) return '';
        return `<div class="mt" style="border-top:1px solid var(--border);padding-top:8px">
          <div class="muted" style="font-size:12px;margin-bottom:4px">🔧 ${t('dtc.procedure')}:</div>
          <ol style="margin-inline-start:18px;font-size:12.5px">
            ${p.steps.map((k, i) => `<li>${t(k)}</li>`).join('')}
          </ol>
          <div class="muted" style="font-size:11px;margin:6px 0 3px">📏 ${t('dtc.measurements')}:</div>
          <div class="flex gap8 wrap">${p.meas.map(([k, v]) => `<span class="badge gray">${t(k)}: <b class="mono">${v}</b></span>`).join('')}</div>
        </div>`;
      })()}
      ${pidHint ? `<div class="mt muted" style="font-size:12px">${t('dtc.watchPid')}: <span class="mono">${pidHint}</span> → <a href="#/live" class="badge blue" style="text-decoration:none">${t('nav.live')}</a></div>` : ''}
      ${(() => {
        const ex = typeof dtcOfflineExplain === 'function' ? dtcOfflineExplain(d.code) : null;
        if (!ex) return '';
        const kindKey = ex.generic ? 'dtx.generic' : 'dtx.mfr';
        return `<div class="mt" style="border-top:1px solid var(--border);padding-top:6px;font-size:11.5px">
          <span class="badge ${ex.generic ? 'green' : 'purple'}">${esc(t(kindKey))}</span>
          <span class="badge blue">${esc(ex.system)}</span>
          ${ex.area ? `<span class="badge gray">${esc(ex.area)}</span>` : ''}
          <div class="muted mt" style="font-size:10.5px">${esc(t('dtx.hint'))}</div></div>`;
      })()}
      <div class="mt flex gap8 wrap">
        <a href="#/live" class="badge blue" style="text-decoration:none">📡 ${t('nav.live')}</a>
        <a href="#/sensors" class="badge purple" style="text-decoration:none">🌡 ${t('nav.sensors')}</a>
        <a href="#/tests" class="badge orange" style="text-decoration:none">🔧 ${t('nav.tests')}</a>
        <button class="badge green" data-copy="${d.code}" style="border:none;cursor:pointer">📋 ${d.code}</button>
        <button class="badge orange" data-job="${d.code}" style="border:none;cursor:pointer">🧾 ${t('job.new')}</button>
        <button class="badge blue" data-print="${d.code}" style="border:none;cursor:pointer">🖨</button>
        <button class="badge purple" data-ai="${d.code}" style="border:none;cursor:pointer">🤖 ${t('dtx.ai')}</button>
      </div>
      <div class="mt muted" style="font-size:11px">
        Status: <span class="badge yellow">${t('dtc.pending')}</span>
        <span class="badge purple">${t('dtc.permanent')}</span>
      </div>
      <div class="dtc-detail-extra"></div>
      <div class="mt" id="dtcRelated"></div>`;
    if (BF.store.get('aiHidden')) { const b = det.querySelector('[data-ai]'); if (b) b.remove(); }
    det.querySelector('[data-copy]').onclick = () => {
      navigator.clipboard.writeText(d.code).then(() => toast(t('toast.copied')));
    };
    det.querySelector('[data-job]').onclick = () => {
      const v = BF.vehicle && BF.vehicle();
      BF.store.set('jobDraft', { codes: [d.code], vehicle: v ? (v.make + ' ' + (v.model || '')) : '', complaint: d.desc });
      location.hash = '#/jobs';
    };
    det.querySelector('[data-ai]').onclick = async () => {
      const box = det.querySelector('.dtc-detail-extra');
      if (typeof aiExplainCode !== 'function') { toast(t('dtx.noAi')); return; }
      box.insertAdjacentHTML('beforeend',
        `<div class="mt" id="dtcAiOut"><div class="muted" style="font-size:12px">🤖 ${esc(t('dtx.thinking'))}</div></div>`);
      try {
        const veh = BF.vehicle && BF.vehicle();
        const txt = await aiExplainCached(d, veh);
        const out = box.querySelector('#dtcAiOut');
        if (out) out.innerHTML = `<div class="mt" style="border-top:1px solid var(--border);padding-top:8px">
          <div class="muted" style="font-size:11px;margin-bottom:4px">🤖 ${esc(t('dtx.ai'))}:</div>
          <div style="font-size:12.5px;white-space:pre-wrap">${esc(txt)}</div></div>`;
      } catch (e) {
        const out = box.querySelector('#dtcAiOut');
        if (out) out.innerHTML = `<div class="mt"><span class="badge red">${esc(t('dtx.aiFail'))}</span>
          <span class="muted" style="font-size:11px"> ${esc(e.message || '')} — ${t('dtx.aiSetup')}</span></div>`;
      }
    };
    det.querySelector('[data-print]').onclick = () => {
      const fam2 = dtcFamily(d.code)[0];
      const proc = DTC_PROC[fam2];
      BFReport.open({
        title: d.code, tag: d.sys,
        reportNo: d.code,
        summary: [{ label: t('dtc.severity.' + d.sev) || d.sev, value: '', tone: d.sev === 'high' ? 'red' : d.sev === 'med' ? 'amber' : 'gray' }],
        sections: [
          { icon: '⚠️', title: d.desc || '', body: `<div class="doc-note">${BFReport.badge(t(FAMILY_LABEL[fam2] || 'dtc.fam.powertrain') || '', 'blue')}</div>` },
          { icon: '🔧', title: t('dtc.causes'), body: `<ul class="doc-list">${(d.causes || []).map(c => `<li>${esc(c)}</li>`).join('')}</ul>` },
          ...(proc ? [{
            icon: '🛠️', title: t('dtc.procedure'),
            body: `<ol class="doc-list">${(proc.steps || []).map(s => `<li>${esc(t(s))}</li>`).join('')}</ol>`,
          }, {
            icon: '📊', title: t('dtc.measurements'),
            body: BFReport.table([t('dtc.col.name') || 'Parameter', t('dtc.col.value') || 'Spec'],
              (proc.meas || []).map(([k, v]) => [esc(t(k)), `<span class="doc-code">${esc(v)}</span>`])),
          }] : []),
        ],
      });
    };
    // related codes: same family, same system, exclude self, max 8
    const rel = DTC_DB.filter(x => x.code !== d.code && x.sys === d.sys && dtcFamily(x.code)[0] === fam).slice(0, 8);
    if (rel.length) {
      det.querySelector('#dtcRelated').innerHTML =
        `<div class="muted" style="font-size:11px;margin-bottom:4px">${t('dtc.related')}:</div>` +
        rel.map(r => `<button class="badge blue" data-rel="${r.code}" style="border:none;cursor:pointer;margin:2px">${r.code}</button>`).join(' ');
      det.querySelectorAll('[data-rel]').forEach(b => b.onclick = () => {
        expanded = b.dataset.rel; render();
        const el2 = document.querySelector('.dtc-detail');
        if (el2) el2.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
    // cross-link: does this code exist in the user's fault history / freeze frames?
    const hist = BF.store.get('dtcHistory', []);
    const mine = hist.filter(s => (s.codes || []).some(c => c.code === d.code));
    const hasFF = BF.store.get('ffHistory', []).some(f => f.code === d.code);
    // freeze-frame preview: show captured values if a snapshot exists for this code
    const ff = (BF.store.get('ffHistory', []) || []).find(f => f.code === d.code);
    if (ff && ff.rows && ff.rows.length) {
      const rows = ff.rows.slice(0, 8)
        .map(r => `<span class="badge gray mono">${esc(r.name)}: ${r.v} ${esc(r.unit || '')}</span>`).join(' ');
      det.querySelector('.dtc-detail-extra').insertAdjacentHTML('beforeend',
        `<div class="mt"><div class="muted" style="font-size:11px;margin-bottom:4px">❄ ${t('dtc.ffData')}${ff.live ? ' · LIVE' : ''} (${new Date(ff.ts).toLocaleDateString()}):</div><div class="flex gap8 wrap">${rows}</div></div>`);
    }
    if (mine.length) {
      const lastTs = Math.max(...mine.map(s => s.ts || 0));
      const lastStr = lastTs ? new Date(lastTs).toLocaleDateString() : '';
      const target = det.querySelector('.dtc-detail-extra');
      if (target) target.innerHTML =
        `<div class="mt" style="font-size:12px;color:var(--green)">📈 ${mine.length}× ${t('dtc.seenTimes')}${lastStr ? ` · ${t('dtc.lastSeen')}: ${lastStr}` : ''}</div>`;
    }
    if (mine.length || hasFF) {
      det.innerHTML += `<div class="mt flex gap8 wrap">` +
        (mine.length ? `<a href="#/faults" class="badge blue" style="text-decoration:none">📈 ${mine.length}× ${t('dtc.inHistory')}</a>` : '') +
        (hasFF ? `<a href="#/freezeframe" class="badge purple" style="text-decoration:none">❄ ${t('dtc.hasFF')}</a>` : '') +
        `</div>`;
    }
    c.appendChild(det);
  }

  q.oninput = render;
  sys.onchange = render;
  sev.onchange = render;
  symp.onchange = render;
  srt.onchange = render;
  mkf.onchange = render;
  render();
}
