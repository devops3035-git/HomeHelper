"""Shared vocabulary between the app and the API. Keep in sync with
mobile/src/constants/categories.js"""
from enum import Enum




class ExpenseCategory(str, Enum):
    GROCERY = "grocery"
    MEAT = "meat"
    MILK = "milk"
    GAS = "gas"
    EB_BILL = "eb_bill"
    WATER_CAN = "water_can"
    MEDICAL = "medical"
    MOBILE = "mobile"
    INTERNET = "internet"
    OTT = "ott"
    BIKE = "bike"
    CAR = "car"
    SCHOOL_FEES = "school_fees"
    INVESTMENT = "investment"
    OTHERS = "others"




class ReminderType(str, Enum):
    GAS_BOOKING = "gas_booking"
    EB_BILL = "eb_bill"
    MEDICINE = "medicine"
    MOBILE_RECHARGE = "mobile_recharge"
    INTERNET_BILL = "internet_bill"
    BIKE_SERVICE = "bike_service"
    INSURANCE = "insurance"
    CUSTOM = "custom"




class Recurrence(str, Enum):
    NONE = "none"
    DAILY = "daily"
    WEEKLY = "weekly"
    MONTHLY = "monthly"
    QUARTERLY = "quarterly"
    HALF_YEARLY = "half_yearly"
    YEARLY = "yearly"




class ReminderStatus(str, Enum):
    PENDING = "pending"
    SNOOZED = "snoozed"
    COMPLETED = "completed"




# Firestore collection / subcollection names
USERS = "users"
EXPENSES = "expenses"
BUDGETS = "budgets"
REMINDERS = "reminders"
REMINDER_LOGS = "reminderLogs"
CATEGORY_ITEMS = "categoryItems"
DEVICES = "devices"
