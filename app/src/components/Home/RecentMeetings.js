import React from 'react';
import withStyles from '@material-ui/core/styles/withStyles';
import { FormattedMessage } from 'react-intl';
import List from '@material-ui/core/List';
import StarsIcon from '@material-ui/icons/Stars';
import NotificationMessage from '../General/NotificationMessage';
import Alert from '@material-ui/lab/Alert';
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

let lastRoomId = null;

class RecentMeetings extends React.Component
{
	constructor(props)
	{
		super(props);

		this.meetings = window.meetingsManage.getRecentMeetings();

		this.saved = false;
		this.state = {
			meetings : this.meetings,
			saved    : false
		};
	}

	saveMeet(roomId)
	{
	  	lastRoomId = roomId;

	  	const { saved } = this.state;

		window.meetingsManage.setToFavorite(roomId).then(() =>
		{
			this.saved = true;
			this.setState({ saved });

			setTimeout(() =>
			{
				if (lastRoomId === roomId)
				{
					this.saved = false;
					this.setState({ saved });
				}
			}, 2000);
		});
	}

	render()
	{
		const { classes } = this.props;
		const { saved } = this.state;

		return (
			<div className={classes.root}>
				{this.meetings.length === 0 &&
					<Alert severity='info'>
						<FormattedMessage
							id='room.emptyRecentMeetings'
							defaultMessage='No recent meetings'
						/>
					</Alert>
				}
				{this.saved &&
					<NotificationMessage
						open={saved}
						title={'Saved'}
						message={
							<FormattedMessage
								id='meet.savedMeeting'
								defaultMessage='Meeting saved to favorites'
							/>
						}
					/>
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
								icon={<StarsIcon/>}
								onClick={() =>
								{
									this.saveMeet(row.name);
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
export default withStyles(styles)(RecentMeetings);
