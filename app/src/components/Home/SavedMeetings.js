import React from 'react';
import withStyles from '@material-ui/core/styles/withStyles';
import Alert from '@material-ui/lab/Alert';
import { FormattedMessage } from 'react-intl';
import List from '@material-ui/core/List';
import DeleteIcon from '@material-ui/icons/Delete';
import MeetingList from './MeetingList';
const styles = (theme) => ({
	root : {
		width           : 'calc(100% + 48px)',
		backgroundColor : theme.palette.background.paper,
		maxHeight       : '330px',
		minHeight       : '100px',
		overflowY       : 'auto',
		margin         	: '-24px'
	}
});

class SavedMeetings extends React.Component
{
	constructor(props)
	{
		super(props);

		this.meetings = [];
		this.loadMeetings();
		this.state = {
			meetings : this.meetings
		};
	}

	loadMeetings()
	{
		this.meetings = window.meetingsManage.getFavoriteMeetings();
	}

	deleteMeeting(meet)
	{
		const { meetings } = this.state;

		window.meetingsManage.deleteMeet(meet, window.meetingsManage.FAVORITE_KEY).then(() =>
		{
			this.loadMeetings();
			this.setState(meetings);
		});
	}

	render()
	{
		const { classes } = this.props;

		return (
			<div className={classes.root}>
				{this.meetings.length === 0 &&
				<Alert severity='info'>
					<FormattedMessage
						id='meet.emptySavedMeetings'
						defaultMessage='No saved meetings'
					/>
				</Alert>
				}
				<List>
					{this.meetings.map((row) =>
					{
						return (
							<MeetingList
								link={() =>
								{
									this.props.onClick(row.description, row.name);
									window.location.href = `/${row.name}`;
								}}
								icon={<DeleteIcon/>}
								onClick={() =>
								{
									this.deleteMeeting(row.name);
								}}
								data={row}
							/>
						);
					})}
				</List>
			</div>
		);
	}
}
export default withStyles(styles)(SavedMeetings);
