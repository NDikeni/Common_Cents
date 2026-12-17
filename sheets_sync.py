import os
import gspread
from dotenv import load_dotenv

worksheet = None
last_row = None
sh = None

def gspread_setup():
    #Load all my var's from hidden env file
    load_dotenv()

    #Rebuild creditentials dictionary 
    credentials_dict = {
        "type": os.getenv("GCP_PROJECT_ID"),
        "project_id": os.getenv("GCP_PROJECT_ID"),
        "private_key_id": os.getenv("GCP_PRIVATE_KEY_ID"),
        "private_key": os.getenv("GCP_PRIVATE_KEY"),
        "client_email": os.getenv("GCP_CLIENT_EMAIL"),
        "client_id": os.getenv("GCP_CLIENT_ID"),
        "auth_uri": os.getenv("GCP_AUTH_URI"),
        "token_uri": os.getenv("GCP_TOKEN_URI")
    }

    #Handshake with google via the credentials
    gc = gspread.service_account_from_dict(credentials_dict)

    # Test
    global worksheet,last_row
    file = os.getenv("FILE_URL")
    sh = gc.open_by_url(file)
    worksheet = sh.get_worksheet(4)
    #worksheet.update_name
    table_range = worksheet.range("MyTable")
    last_row = table_range[-1].row

    return worksheet

def save_trans_to_gspread(list_trans: list):
    '''
        Save transaction to gspread by appending a row
    '''
    new_row_data = list_trans
    global worksheet,last_row

    worksheet.insert_row(
        values=new_row_data,
        index=last_row +1,
        value_input_option="USER_ENTERED",
        inherit_from_before=True
    )
    #table_range = worksheet.
    print("Sync successful with in-memory credentials!")


def update_table_range():
    global sh, worksheet,last_row
    #Left off deciding that I;m going to get the named range ID, delete the named range and update it to include the new table

    #1. Find the named range I
    named_ranges = sh.list_named_ranges
    range_id = ""
    for range["name"] in named_ranges:
        if range  == "MyTable":
            range_id = range["namedRangeId"]


    #2. Delete the range
def return_cell_under_row(cell_address : str):
    '''
        Return cell address
    '''
    new_cell_row = chr(ord(cell_address[0]) + 1)
    new_cell_number = str(int(cell_address[1:]) + 1)
    new_cell = new_cell_row + new_cell_number
    return new_cell

#Setting up a new table
'''
    1. Define a named range (including title) - call it MyTable
    2. Update the workseet number in line 26
    3. Update the name of the range in the funciton def update_table_range():
'''